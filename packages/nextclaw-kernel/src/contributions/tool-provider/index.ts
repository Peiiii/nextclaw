import type { NextclawKernel } from "@kernel/app/nextclaw-kernel.js";
import type { ToolProvider } from "@kernel/types/agent-run.types.js";
import { Contribution } from "@nextclaw/shared";
import { SessionProjectContextResolver } from "@nextclaw/core";
import { AssetToolProvider } from "./providers/asset-tool.provider.js";
import { CoreToolProvider } from "./providers/core-tool.provider.js";
import { MessagingToolProvider } from "./providers/messaging-tool.provider.js";
import { ProjectToolProvider } from "./providers/project-tool.provider.js";
import { SessionToolProvider } from "./providers/session-tool.provider.js";
import { ShowContentToolProvider } from "./providers/show-content-tool.provider.js";
import { InboxDeliveryToolProvider } from "./providers/inbox-delivery-tool.provider.js";
import { ObservationToolProvider } from "./providers/observation-tool.provider.js";
import { DesktopToolProvider } from "./providers/desktop-tool.provider.js";
import { ServiceActionToolProvider } from "./providers/service-action-tool.provider.js";
import { ServiceAppJobToolProvider } from "./providers/service-app-job-tool.provider.js";
import { ServiceAppAiCapabilityToolProvider } from "./providers/service-app-ai-capability-tool.provider.js";
import { AppPackageDependencyToolProvider } from "./providers/app-package-dependency-tool.provider.js";
import { McpToolProvider } from "./providers/mcp-tool.provider.js";
import { ToolProviderRunContextService } from "./services/tool-provider-run-context.service.js";

import { ResourceToolProvider } from "./providers/resource-tool.provider.js";

export { ShowContentToolProvider, ResourceToolProvider };

export class ToolProviderContribution extends Contribution {
  constructor(private readonly kernel: NextclawKernel) {
    super();
  }

  protected setup = (): void => {
    for (const provider of this.createToolProviders()) {
      this.effect(() => this.kernel.toolProviderManager.register(provider));
    }
  };

  private createToolProviders = (): ToolProvider[] => {
    const runContextService = new ToolProviderRunContextService(
      this.kernel.sessionManager,
      this.kernel.agents,
      this.kernel.configManager,
      new SessionProjectContextResolver(),
    );
    return [
      new ResourceToolProvider(this.kernel.systemObjectReferenceManager),
      new ShowContentToolProvider(
        this.kernel.eventBus,
        this.kernel.panelAppManager,
      ),
      new InboxDeliveryToolProvider(this.kernel.inboxDeliveryManager),
      new ObservationToolProvider(this.kernel.observations),
      new DesktopToolProvider(
        runContextService,
        this.kernel.extensions.getDesktopHost(),
        this.kernel.featureControls,
      ),
      new CoreToolProvider(
        runContextService,
        this.kernel.getGatewayController,
        this.kernel.execRunner,
      ),
      new MessagingToolProvider(
        runContextService,
        this.kernel.channels,
        this.kernel.automation,
        this.kernel.extensions,
      ),
      new ProjectToolProvider(
        runContextService,
        this.kernel.projectManager,
        this.kernel.projectWorkManager,
      ),
      new SessionToolProvider(
        runContextService,
        this.kernel.sessionManager,
        this.kernel.sessionRequests,
        this.kernel.sessionSearch,
      ),
      new AssetToolProvider(this.kernel.assetStore),
      new ServiceActionToolProvider(
        runContextService,
        this.kernel.serviceAppManager,
      ),
      new ServiceAppJobToolProvider(
        runContextService,
        this.kernel.serviceAppManager,
      ),
      new ServiceAppAiCapabilityToolProvider(this.kernel.serviceAppManager),
      new AppPackageDependencyToolProvider(this.kernel.appPackageManager),
      new McpToolProvider(
        runContextService,
        this.kernel.mcpManager,
        this.kernel.featureControls,
      ),
    ];
  };
}
