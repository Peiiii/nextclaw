import { Hono, type Handler } from "hono";
import type { NcpMessageAbortPayload, NcpRunHandle, NcpStreamRequestPayload } from "@nextclaw/ncp";
import { AccessManager } from "@nextclaw/kernel";
import { ingressKeys, type AgentRunContinueIngressPayload, type AgentRunEditMessageIngressPayload, type AgentRunSendIngressPayload, type IngressEnvelope } from "@nextclaw/shared";
import { AgentsRoutesController } from "@nextclaw-server/features/agents/index.js";
import { AppRoutesController } from "@nextclaw-server/app/controllers/app.controller.js";
import { CapabilityAccessRoutesController } from "@nextclaw-server/app/controllers/capability-access.controller.js";
import { FeatureControlsRoutesController } from "@nextclaw-server/features/feature-controls/index.js";
import { AppPackagesRoutesController } from "@nextclaw-server/features/app-packages/index.js";
import { AppDataRoutesController } from "@nextclaw-server/features/app-data/index.js";
import { SystemObjectReferencesRoutesController } from "@nextclaw-server/app/controllers/system-object-references.controller.js";
import { AuthRoutesController, UiAuthService } from "@nextclaw-server/features/auth/index.js";
import { ConfigRoutesController } from "@nextclaw-server/features/config/index.js";
import { CronRoutesController } from "@nextclaw-server/features/cron/index.js";
import { InboxDeliveriesRoutesController } from "@nextclaw-server/features/inbox-deliveries/index.js";
import { NcpAssetRoutesController } from "@nextclaw-server/features/attachments/index.js";
import { NcpSessionRoutesController, ContextCompactionSettingsController } from "@nextclaw-server/features/sessions/index.js";
import { McpMarketplaceController, mountMarketplaceRoutes, resolveMarketplaceBaseUrls, SkillMarketplaceController } from "@nextclaw-server/features/marketplace/index.js";
import { McpRoutesController, mountMcpRoutes } from "@nextclaw-server/features/mcp/index.js";
import { RemoteRoutesController } from "@nextclaw-server/features/remote-access/index.js";
import { RuntimeControlRoutesController } from "@nextclaw-server/features/runtime-control/index.js";
import { RuntimeUpdateRoutesController } from "@nextclaw-server/features/runtime-update/index.js";
import { PanelAppsRoutesController } from "@nextclaw-server/features/panel-apps/index.js";
import { PreferencesRoutesController } from "@nextclaw-server/features/preferences/index.js";
import { ProjectMaterialRoutesController, ProjectWorkRoutesController, ProjectsRoutesController } from "@nextclaw-server/features/projects/index.js";
import { ServiceAppsRoutesController } from "@nextclaw-server/features/service-apps/index.js";
import { err, ok, readJson } from "@nextclaw-server/shared/utils/http-response.utils.js";
import { createNcpSessionEventStreamResponse } from "@nextclaw-server/app/utils/ncp-session-event-stream.utils.js";
import { ServerPathRoutesController, type ServerPathWatchService } from "@nextclaw-server/features/server-path/index.js";
import type { UiRouterOptions } from "@nextclaw-server/app/types/router-options.types.js";

const NCP_AGENT_BASE_PATH = "/api/ncp/agent";
const AGENT_RUNS_BASE_PATH = "/api/agent-runs";

function createUiRouteControllers(options: UiRouterOptions, authService: UiAuthService, marketplaceBaseUrls: readonly string[], serverPathWatchService?: ServerPathWatchService) {
  const { kernel, panelAppClientSdkScript, remoteAccess, runtimeControl, runtimeUpdate } = options;
  return {
    app: new AppRoutesController(options),
    capabilityAccess: new CapabilityAccessRoutesController({
      capabilityGrantManager: kernel.capabilityGrants,
      getDesktopHost: () => kernel.extensions.getDesktopHost(),
    }),
    featureControls: new FeatureControlsRoutesController(kernel.featureControls),
    appPackages: new AppPackagesRoutesController(kernel.appPackageManager),
    appData: new AppDataRoutesController(kernel.appDataManager),
    agents: new AgentsRoutesController(options),
    auth: new AuthRoutesController(authService),
    config: new ConfigRoutesController(options),
    cron: new CronRoutesController(options),
    inboxDeliveries: new InboxDeliveriesRoutesController(kernel.inboxDeliveryManager),
    systemObjectReferences: new SystemObjectReferencesRoutesController(kernel.systemObjectReferenceManager),
    ncpSession: new NcpSessionRoutesController(options),
    contextCompactionSettings: new ContextCompactionSettingsController(options),
    ncpAsset: new NcpAssetRoutesController(options),
    panelApps: new PanelAppsRoutesController(kernel.panelAppManager, {
      panelAppClientSdkScript,
    }),
    preferences: new PreferencesRoutesController(kernel.preferenceManager),
    projects: new ProjectsRoutesController(kernel.projectManager),
    projectMaterials: new ProjectMaterialRoutesController(kernel.projectMaterials),
    projectWork: new ProjectWorkRoutesController(kernel.projectWorkManager),
    serviceApps: new ServiceAppsRoutesController({
      panelAppManager: kernel.panelAppManager,
      serviceAppManager: kernel.serviceAppManager,
      portableRuntimeAcceptance: kernel.portableRuntimeAcceptance,
    }),
    serverPath: new ServerPathRoutesController(serverPathWatchService),
    remote: remoteAccess ? new RemoteRoutesController(remoteAccess) : null,
    runtimeControl: runtimeControl ? new RuntimeControlRoutesController(runtimeControl) : null,
    runtimeUpdate: runtimeUpdate ? new RuntimeUpdateRoutesController(runtimeUpdate) : null,
    skillMarketplace: new SkillMarketplaceController(options, marketplaceBaseUrls),
    mcpMarketplace: new McpMarketplaceController(options, marketplaceBaseUrls),
    mcp: new McpRoutesController(options),
  };
}
type UiRouteControllers = ReturnType<typeof createUiRouteControllers>;
type HttpMethod = "delete" | "get" | "patch" | "post" | "put";
type RouteDefinition = readonly [HttpMethod, string, Handler];

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
function hasOwn(value: Record<string, unknown>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(value, key);
}

function isValidSendEnvelope(value: unknown): value is AgentRunSendIngressPayload {
  if (!isRecord(value)) {
    return false;
  }
  const sessionId = readOptionalSendIdentity(value, "sessionId");
  const peerId = readOptionalSendIdentity(value, "peerId");
  if (sessionId === null || peerId === null || (sessionId && peerId)) {
    return false;
  }
  const hasMessage = hasOwn(value, "message");
  const hasContent = hasOwn(value, "content");
  if (hasMessage === hasContent) {
    return false;
  }
  return hasMessage ? isRecord(value.message) : Array.isArray(value.content);
}

function readOptionalSendIdentity(value: Record<string, unknown>, key: "peerId" | "sessionId"): string | null | undefined {
  if (!hasOwn(value, key)) {
    return undefined;
  }
  const raw = value[key];
  if (typeof raw !== "string") {
    return null;
  }
  const trimmed = raw.trim();
  return trimmed || null;
}

function readStreamPayload(url: string): NcpStreamRequestPayload | null {
  const sessionId = new URL(url).searchParams.get("sessionId")?.trim();
  return sessionId ? { sessionId } : null;
}

function isAbortPayload(value: unknown): value is NcpMessageAbortPayload {
  return isRecord(value) && typeof value.sessionId === "string" && value.sessionId.trim().length > 0;
}

function isContinuePayload(value: unknown): value is AgentRunContinueIngressPayload {
  return isRecord(value) && typeof value.sessionId === "string" && value.sessionId.trim().length > 0;
}

function isEditMessagePayload(value: unknown): value is AgentRunEditMessageIngressPayload {
  if (!isRecord(value) || typeof value.sessionId !== "string" || !value.sessionId.trim() || typeof value.messageId !== "string" || !value.messageId.trim() || !isRecord(value.message)) {
    return false;
  }
  const message = value.message;
  return typeof message.id === "string" && message.id.trim().length > 0 && message.role === "user" && Array.isArray(message.parts) && message.parts.length > 0;
}

class UiRouteRegistry {
  constructor(
    private readonly app: Hono,
    private readonly options: UiRouterOptions,
    private readonly controllers: UiRouteControllers,
  ) {}

  private readonly mountRoutes = (routes: readonly RouteDefinition[]): void => {
    for (const [method, path, handler] of routes) {
      this.app[method](path, handler);
    }
  };

  private readonly mountAgentRunRoutes = (basePath: string, kernel: UiRouterOptions["kernel"]): void => {
    this.app.post(`${basePath}/send`, async (c) => {
      const body = await readJson<AgentRunSendIngressPayload>(c.req.raw);
      if (!body.ok || !isValidSendEnvelope(body.data)) {
        return c.json(err("INVALID_BODY", "Invalid NCP request envelope."), 400);
      }
      const handle = await kernel.ingress.handle<AgentRunSendIngressPayload, NcpRunHandle>(
        {
          type: ingressKeys.agentRun.send,
          payload: body.data,
        },
        { source: "ui-http" },
      );
      return c.json(ok(handle));
    });
    this.app.get(`${basePath}/stream`, (c) => {
      const payload = readStreamPayload(c.req.raw.url);
      if (!payload) {
        return c.json(err("INVALID_QUERY", "sessionId is required."), 400);
      }
      return createNcpSessionEventStreamResponse(kernel.eventBus, payload, c.req.raw.signal);
    });
    this.app.post(`${basePath}/abort`, async (c) => {
      const body = await readJson<NcpMessageAbortPayload>(c.req.raw);
      if (!body.ok || !isAbortPayload(body.data)) {
        return c.json(err("INVALID_BODY", "sessionId is required."), 400);
      }
      await kernel.ingress.handle<NcpMessageAbortPayload, void>(
        {
          type: ingressKeys.agentRun.abort,
          payload: body.data,
        },
        { source: "ui-http" },
      );
      return c.json(ok({ accepted: true }));
    });
    this.app.post(`${basePath}/edit-message`, async (c) => {
      const body = await readJson<AgentRunEditMessageIngressPayload>(c.req.raw);
      if (!body.ok || !isEditMessagePayload(body.data)) {
        return c.json(err("INVALID_BODY", "A valid sessionId, messageId, and user message are required."), 400);
      }
      const handle = await kernel.ingress.handle<AgentRunEditMessageIngressPayload, NcpRunHandle>(
        {
          type: ingressKeys.agentRun.editMessage,
          payload: body.data,
        },
        { source: "ui-http" },
      );
      return c.json(ok(handle));
    });
    this.app.post(`${basePath}/continue`, async (c) => {
      const body = await readJson<AgentRunContinueIngressPayload>(c.req.raw);
      if (!body.ok || !isContinuePayload(body.data)) {
        return c.json(err("INVALID_BODY", "sessionId is required."), 400);
      }
      const handle = await kernel.ingress.handle<AgentRunContinueIngressPayload, NcpRunHandle>(
        {
          type: ingressKeys.agentRun.continue,
          payload: body.data,
        },
        { source: "ui-http" },
      );
      return c.json(ok(handle));
    });
  };

  private readonly mountNcpAgentRoutes = (kernel: UiRouterOptions["kernel"], ncpAsset: UiRouteControllers["ncpAsset"]): void => {
    this.mountAgentRunRoutes(NCP_AGENT_BASE_PATH, kernel);
    this.mountRoutes([
      ["post", "/api/ncp/assets", ncpAsset.putAssets],
      ["get", "/api/ncp/assets/content", ncpAsset.getAssetContent],
    ]);
  };

  private readonly mountResourceRoutes = (): void => {
    const { appData, appPackages, capabilityAccess, featureControls, ncpSession, inboxDeliveries, panelApps, preferences, projects, projectMaterials, projectWork, serviceApps, serverPath, systemObjectReferences } = this.controllers;
    this.mountRoutes([
      ["get", "/api/ncp/session-types", ncpSession.getSessionTypes],
      ["get", "/api/ncp/sessions", ncpSession.listSessions],
      ["get", "/api/ncp/sessions/:sessionId", ncpSession.getSession],
      ["put", "/api/ncp/sessions/:sessionId", ncpSession.patchSession],
      ["post", "/api/ncp/sessions/:sessionId/context/compact", ncpSession.compactSessionContext],
      ["get", "/api/ncp/sessions/:sessionId/observations", ncpSession.listSessionObservations],
      ["patch", "/api/ncp/sessions/:sessionId/observations/:kind/:id", ncpSession.updateSessionObservation],
      ["get", "/api/ncp/sessions/:sessionId/usage", ncpSession.getSessionTokenUsage],
      ["get", "/api/ncp/sessions/:sessionId/messages", ncpSession.listSessionMessages],
      ["get", "/api/ncp/sessions/:sessionId/messages/:messageId/parts/:part", ncpSession.readSessionMessagePart],
      ["post", "/api/ncp/sessions/:sessionId/history/prepare", ncpSession.prepareSessionHistory],
      ["delete", "/api/ncp/sessions/:sessionId/history/preparation", ncpSession.cancelSessionHistoryPreparation],
      ["get", "/api/ncp/sessions/:sessionId/queued-inputs", ncpSession.listSessionQueuedInputs],
      ["delete", "/api/ncp/sessions/:sessionId/queued-inputs/:queuedInputId", ncpSession.deleteSessionQueuedInput],
      ["post", "/api/ncp/sessions/:sessionId/queued-inputs/:queuedInputId/steer", ncpSession.steerSessionQueuedInput],
      ["get", "/api/ncp/sessions/:sessionId/pending-inputs", ncpSession.listSessionPendingInputs],
      ["get", "/api/ncp/sessions/:sessionId/user-questions", ncpSession.listSessionUserQuestions],
      ["post", "/api/ncp/sessions/:sessionId/user-questions/:questionId/resolve", ncpSession.resolveSessionUserQuestion],
      ["get", "/api/ncp/sessions/:sessionId/skills", ncpSession.getSessionSkills],
      ["delete", "/api/ncp/sessions/:sessionId", ncpSession.deleteSession],
      ["get", "/api/inbox/deliveries", inboxDeliveries.list],
      ["get", "/api/inbox/deliveries/:deliveryId", inboxDeliveries.get],
      ["patch", "/api/inbox/deliveries/:deliveryId", inboxDeliveries.updateState],
      ["delete", "/api/inbox/deliveries/:deliveryId", inboxDeliveries.delete],
      ["get", "/api/system-object-references", systemObjectReferences.list],
      ["post", "/api/system-object-references/resolve", systemObjectReferences.resolve],
      ["get", "/api/capability-grants", capabilityAccess.listGrants],
      ["post", "/api/capability-grants", capabilityAccess.grant],
      ["delete", "/api/capability-grants", capabilityAccess.revoke],
      ["get", "/api/feature-controls", featureControls.get],
      ["get", "/api/desktop-host/status", capabilityAccess.getDesktopStatus],
      ["get", "/api/desktop-host/permissions", capabilityAccess.getDesktopPermissions],
      ["post", "/api/desktop-host/permissions/request", capabilityAccess.requestDesktopPermissions],
      ["post", "/api/desktop-host/permissions/open-settings", capabilityAccess.openDesktopPermissionSettings],
      ["get", "/api/app-packages", appPackages.list],
      ["get", "/api/app-data", appData.list],
      ["delete", "/api/app-data/:dataId", appData.deleteRetained],
      ["get", "/api/app-package-operations", appPackages.listOperations],
      ["post", "/api/app-package-operations/install", appPackages.startInstallOperation],
      ["post", "/api/app-package-operations/:appId/update", appPackages.startUpdateOperation],
      ["post", "/api/app-package-operations/:appId/rollback", appPackages.startRollbackOperation],
      ["post", "/api/app-package-operations/:appId/uninstall", appPackages.startUninstallOperation],
      ["post", "/api/app-packages/install", appPackages.install],
      ["get", "/api/app-packages/:appId", appPackages.get],
      ["get", "/api/app-packages/:appId/dependencies", appPackages.inspectDependencies],
      ["get", "/api/app-packages/:appId/dependencies/verify", appPackages.verifyDependencies],
      ["post", "/api/app-packages/:appId/dependencies/setup", appPackages.setupDependencies],
      ["post", "/api/app-packages/:appId/dependencies/bind", appPackages.bindDependency],
      ["post", "/api/app-packages/:appId/dependencies/unbind", appPackages.unbindDependency],
      ["get", "/api/app-packages/:appId/secrets", appPackages.inspectSecrets],
      ["get", "/api/app-packages/:appId/document-access", appPackages.inspectDocumentAccess],
      ["post", "/api/app-packages/:appId/document-access/grant", appPackages.grantDocumentAccess],
      ["post", "/api/app-packages/:appId/document-access/revoke", appPackages.revokeDocumentAccess],
      ["post", "/api/app-packages/:appId/secrets/verify", appPackages.verifySecrets],
      ["post", "/api/app-packages/:appId/secrets/bind", appPackages.bindSecret],
      ["post", "/api/app-packages/:appId/secrets/unbind", appPackages.unbindSecret],
      ["post", "/api/app-packages/:appId/enable", appPackages.enable],
      ["post", "/api/app-packages/:appId/disable", appPackages.disable],
      ["post", "/api/app-packages/:appId/update", appPackages.update],
      ["post", "/api/app-packages/:appId/rollback", appPackages.rollback],
      ["delete", "/api/app-packages/:appId", appPackages.uninstall],
      ["get", "/api/panel-apps", panelApps.list],
      ["get", "/api/panel-apps/:id", panelApps.get],
      ["get", "/api/panel-app-bridge.js", panelApps.getPanelAppBridgeScript],
      ["get", "/api/panel-app-client-sdk.js", panelApps.getPanelAppClientSdkScript],
      ["post", "/api/panel-app-bridge-sessions", panelApps.createBridgeSession],
      ["delete", "/api/panel-app-bridge-sessions/:token", panelApps.deleteBridgeSession],
      ["post", "/api/panel-app-client-grants/:appId", panelApps.grantClient],
      ["delete", "/api/panel-app-client-grants/:appId", panelApps.revokeClient],
      ["post", "/api/panel-app-agent/send", panelApps.sendAgentMessage],
      ["post", "/api/panel-app-agent/generate-object", panelApps.generateAgentObject],
      ["post", "/api/panel-app-agent-capabilities/:capability/grant", panelApps.grantAgentCapability],
      ["patch", "/api/panel-apps/:id/preferences", panelApps.updatePanelAppPreferences],
      ["get", "/api/preferences/:key", preferences.get],
      ["put", "/api/preferences/:key", preferences.update],
      ["delete", "/api/preferences/:key", preferences.delete],
      ["get", "/api/projects", projects.list],
      ["delete", "/api/projects/:projectId", projects.remove],
      ["get", "/api/projects/:projectId/agreement", projectMaterials.agreement],
      ["get", "/api/projects/:projectId/skills", projectMaterials.skills],
      ["get", "/api/projects/:projectId/work", projectWork.list],
      ["get", "/api/projects/:projectId/work/summary", projectWork.summary],
      ["get", "/api/projects/:projectId/work/artifacts", projectWork.artifacts],
      ["post", "/api/projects/:projectId/work/items", projectWork.create],
      ["get", "/api/projects/:projectId/work/items/:workItemId", projectWork.get],
      ["patch", "/api/projects/:projectId/work/items/:workItemId", projectWork.update],
      ["delete", "/api/projects/:projectId/work/items/:workItemId", projectWork.delete],
      ["post", "/api/projects/:projectId/work/items/:workItemId/restore", projectWork.restore],
      ["get", "/api/projects/:projectId/work/items/:workItemId/activities", projectWork.activities],
      ["post", "/api/projects/:projectId/work/items/:workItemId/artifacts", projectWork.linkArtifact],
      ["delete", "/api/projects/:projectId/work/items/:workItemId/artifacts/:artifactLinkId", projectWork.unlinkArtifact],
      ["get", "/api/projects/:projectId/work/states", projectWork.listStates],
      ["post", "/api/projects/:projectId/work/states", projectWork.createState],
      ["patch", "/api/projects/:projectId/work/states/:stateId", projectWork.updateState],
      ["delete", "/api/projects/:projectId/work/states/:stateId", projectWork.deleteState],
      ["post", "/api/projects", projects.create],
      ["post", "/api/projects/existing", projects.addExisting],
      ["delete", "/api/panel-apps/:id", panelApps.deletePanelApp],
      ["post", "/api/panel-apps/:id/open", panelApps.recordPanelAppOpened],
      ["get", "/api/panel-apps/:id/content", panelApps.getPanelAppContent],
      ["get", "/api/panel-apps/:id/assets/*", panelApps.getPanelAppAsset],
      ["get", "/api/panel-app-assets/:token/*", panelApps.getPanelAppAssetByToken],
      ["get", "/api/service-apps", serviceApps.listServiceApps],
      ["get", "/api/service-apps/:appId/ai-capabilities", serviceApps.inspectServiceAppAiCapabilities],
      ["post", "/api/service-apps/:appId/ai-capabilities/verify", serviceApps.verifyServiceAppAiCapabilities],
      ["post", "/api/service-apps/:appId/ai-capabilities/bind", serviceApps.bindServiceAppAiCapability],
      ["post", "/api/service-apps/:appId/ai-capabilities/unbind", serviceApps.unbindServiceAppAiCapability],
      ["post", "/api/service-apps/:appId/restart", serviceApps.restartServiceApp],
      ["post", "/api/service-apps/:appId/actions/discover", serviceApps.discoverServiceAppActions],
      ["get", "/api/service-apps/:appId/jobs", serviceApps.listServiceAppJobs],
      ["get", "/api/service-apps/:appId/jobs/:jobId", serviceApps.getServiceAppJob],
      ["get", "/api/service-apps/:appId/jobs/:jobId/watch", serviceApps.watchServiceAppJob],
      ["post", "/api/service-apps/:appId/jobs/:jobId/cancel", serviceApps.cancelServiceAppJob],
      ["get", "/api/service-apps/:appId/resident-inbox", serviceApps.listResidentInbox],
      ["post", "/api/service-apps/:appId/resident-inbox/:eventId/replay", serviceApps.replayResidentDeadLetter],
      ["get", "/api/service-apps/:appId", serviceApps.getServiceApp],
      ["delete", "/api/service-apps/:appId", serviceApps.deleteServiceApp],
      ["get", "/api/service-actions", serviceApps.listServiceActions],
      ["post", "/api/service-actions/:actionId/invoke", serviceApps.invokeServiceAction],
      ["post", "/api/service-apps/:appId/actions/:actionName/invoke", serviceApps.invokeInstalledServiceAction],
      ["get", "/api/runtime-verification-records", serviceApps.listVerificationRecords],
      ["get", "/api/portable-runtime/acceptance/contract", serviceApps.getPortableRuntimeAcceptanceContract],
      ["get", "/api/portable-runtime/acceptance/status", serviceApps.getPortableRuntimeAcceptanceStatus],
      ["get", "/api/portable-runtime/acceptance/export", serviceApps.exportPortableRuntimeAcceptance],
      ["post", "/api/service-actions/:actionId/grant", serviceApps.grantServiceAction],
      ["delete", "/api/service-actions/:actionId/grant", serviceApps.revokeServiceAction],
      ["get", "/api/service-action-grants", serviceApps.listServiceActionGrants],
      ["post", "/api/service-action-grants", serviceApps.grantServiceActions],
      ["post", "/api/agents/:agentId/service-action-grants", serviceApps.grantAgentServiceActions],
      ["post", "/api/agents/:agentId/service-actions/:actionId/invoke", serviceApps.invokeAgentServiceAction],
      ["delete", "/api/service-action-grants/:actionId", serviceApps.revokeServiceActionGrant],
      ["get", "/api/server-paths/browse", serverPath.browse],
      ["get", "/api/server-paths/search", serverPath.search],
      ["post", "/api/server-paths/watch", serverPath.watch],
      ["delete", "/api/server-paths/watch", serverPath.unwatch],
      ["post", "/api/server-paths/directory", serverPath.createDirectory],
      ["post", "/api/server-paths/file", serverPath.createFile],
      ["post", "/api/server-paths/files", serverPath.uploadFiles],
      ["patch", "/api/server-paths/entry", serverPath.renameEntry],
      ["delete", "/api/server-paths/entry", serverPath.deleteEntry],
      ["get", "/api/server-paths/read", serverPath.read],
      ["get", "/api/server-paths/content", serverPath.contentByPath],
      ["get", "/api/server-paths/content/*", serverPath.content],
    ]);
  };

  readonly register = (): void => {
    const { agents, app, auth, config, cron, ncpAsset, remote, runtimeControl, runtimeUpdate } = this.controllers;
    this.mountRoutes([
      ["get", "/api/health", app.health],
      ["get", "/api/app/meta", app.appMeta],
      ["get", "/api/runtime/bootstrap-status", app.bootstrapStatus],
      ["get", "/api/runtime/extensions", app.extensionRuntimeStatus],
      ["get", "/api/runtime/extensions/catalog", app.extensionCatalog],
      ["get", "/api/auth/status", auth.getStatus],
      ["post", "/api/auth/setup", auth.setup],
      ["post", "/api/auth/login", auth.login],
      ["post", "/api/auth/logout", auth.logout],
      ["put", "/api/auth/password", auth.updatePassword],
      ["put", "/api/auth/enabled", auth.updateEnabled],
      ["post", "/api/auth/bridge", auth.issueBridgeSession],
      ["get", "/api/agents", agents.listAgents],
      ["post", "/api/agents", agents.createAgent],
      ["put", "/api/agents/:agentId", agents.updateAgent],
      ["delete", "/api/agents/:agentId", agents.deleteAgent],
      ["get", "/api/agents/:agentId/avatar", agents.getAgentAvatar],
    ]);
    this.mountRoutes([
      ["get", "/api/config", config.getConfig],
      ["get", "/api/config/meta", config.getConfigMeta],
      ["get", "/api/config/schema", config.getConfigSchema],
      ["get", "/api/config/product-analytics/status", config.getProductAnalyticsStatus],
      ["get", "/api/providers", config.listProviders],
      ["get", "/api/provider-templates", config.listProviderTemplates],
      ["get", "/api/provider-model-catalog", config.listProviderModelCatalog],
      ["post", "/api/providers", config.createProvider],
      ["put", "/api/providers/:providerId", config.updateProvider],
      ["delete", "/api/providers/:providerId", config.deleteProvider],
      ["post", "/api/providers/:providerId/test", config.testProviderConnection],
      ["post", "/api/providers/:providerId/models/discover", config.discoverProviderModels],
      ["post", "/api/providers/:providerId/auth/start", config.startProviderAuth],
      ["post", "/api/providers/:providerId/auth/poll", config.pollProviderAuth],
      ["post", "/api/providers/:providerId/auth/import-cli", config.importProviderAuthFromCli],
      ["put", "/api/config/model", config.updateConfigModel],
      ["put", "/api/config/search", config.updateConfigSearch],
      ["put", "/api/config/channels/:channel", config.updateChannel],
      ["post", "/api/config/channels/:channel/auth/start", config.startChannelAuth],
      ["post", "/api/config/channels/:channel/auth/connect", config.connectChannelAuth],
      ["post", "/api/config/channels/:channel/auth/poll", config.pollChannelAuth],
      ["put", "/api/config/secrets", config.updateSecrets],
      ["put", "/api/config/product-analytics", config.updateProductAnalytics],
      ["get", "/api/context-compaction/settings", this.controllers.contextCompactionSettings.get],
      ["put", "/api/context-compaction/settings", this.controllers.contextCompactionSettings.set],
      ["delete", "/api/context-compaction/settings", this.controllers.contextCompactionSettings.reset],
      ["put", "/api/config/runtime", config.updateRuntime],
      ["post", "/api/config/actions/:actionId/execute", config.executeAction],
    ]);
    this.mountResourceRoutes();
    this.mountAgentRunRoutes(AGENT_RUNS_BASE_PATH, this.options.kernel);
    this.mountNcpAgentRoutes(this.options.kernel, ncpAsset);
    this.mountRoutes([
      ["get", "/api/cron", cron.listJobs],
      ["post", "/api/cron", cron.createJob],
      ["delete", "/api/cron/:id", cron.deleteJob],
      ["put", "/api/cron/:id/enable", cron.enableJob],
      ["post", "/api/cron/:id/run", cron.runJob],
    ]);
    if (remote) {
      this.mountRoutes([
        ["get", "/api/remote/status", remote.getStatus],
        ["get", "/api/remote/doctor", remote.getDoctor],
        ["post", "/api/remote/login", remote.login],
        ["post", "/api/remote/auth/start", remote.startBrowserAuth],
        ["post", "/api/remote/auth/poll", remote.pollBrowserAuth],
        ["post", "/api/remote/logout", remote.logout],
        ["put", "/api/remote/account/profile", remote.updateProfile],
        ["put", "/api/remote/settings", remote.updateSettings],
        ["post", "/api/remote/service/:action", remote.controlService],
      ]);
    }
    if (runtimeControl) {
      this.mountRoutes([
        ["get", "/api/runtime/control", runtimeControl.getControl],
        ["post", "/api/runtime/control/start-service", runtimeControl.startService],
        ["post", "/api/runtime/control/restart-service", runtimeControl.restartService],
        ["post", "/api/runtime/control/stop-service", runtimeControl.stopService],
      ]);
    }
    if (runtimeUpdate) {
      this.mountRoutes([
        ["get", "/api/runtime/update", runtimeUpdate.getState],
        ["post", "/api/runtime/update/check", runtimeUpdate.checkForUpdates],
        ["post", "/api/runtime/update/download", runtimeUpdate.downloadUpdate],
        ["post", "/api/runtime/update/apply", runtimeUpdate.applyDownloadedUpdate],
        ["put", "/api/runtime/update/channel", runtimeUpdate.updateChannel],
      ]);
    }
    this.app.post("/webhook", async (c) => {
      const ingress = this.options.kernel.ingress;
      const body = await readJson<IngressEnvelope>(c.req.raw);
      if (!body.ok) {
        return c.json(err("INVALID_BODY", "invalid ingress body"), 400);
      }
      try {
        const result = await ingress.handle(body.data, {
          source: "webhook",
          token: /^Bearer\s+(.+)$/i.exec(c.req.raw.headers.get("authorization")?.trim() ?? "")?.[1]?.trim() || null,
        });
        return c.json(ok(result ?? { accepted: true }));
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        const status = message.toLowerCase().includes("unauthorized") ? 401 : 400;
        return c.json(err("WEBHOOK_FAILED", message), status);
      }
    });
    mountMarketplaceRoutes(this.app, {
      skill: this.controllers.skillMarketplace,
      mcp: this.controllers.mcpMarketplace,
    });
    mountMcpRoutes(this.app, this.controllers.mcp);
  };
}

export function createUiRouter(options: UiRouterOptions, authServiceOverride?: UiAuthService, internal?: { serverPathWatchService?: ServerPathWatchService }): Hono {
  const app = new Hono();
  const marketplaceBaseUrls = resolveMarketplaceBaseUrls(options);
  const authService = authServiceOverride ?? options.authService ?? new UiAuthService(options.kernel.accessManager ?? new AccessManager({ configPath: options.configPath }));
  const controllers = createUiRouteControllers(options, authService, marketplaceBaseUrls, internal?.serverPathWatchService);

  app.notFound((c) => c.json(err("NOT_FOUND", "endpoint not found"), 404));

  app.use("/api/*", async (c, next) => {
    const path = c.req.path;
    if (path === "/api/health" || path === "/api/runtime/bootstrap-status" || path.startsWith("/api/auth/") || path.startsWith("/api/panel-app-assets/")) {
      await next();
      return;
    }
    if (!authService.isProtectionEnabled() || authService.isRequestAuthenticated(c.req.raw)) {
      await next();
      return;
    }
    c.status(401);
    return c.json(err("UNAUTHORIZED", "Authentication required."), 401);
  });

  new UiRouteRegistry(app, options, controllers).register();

  return app;
}
