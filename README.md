# Canary Release Demo with ArgoCD and Argo Rollouts

This repository demonstrates a modern, scalable, and hierarchical "App of Apps" pattern using ArgoCD and Argo Rollouts for Canary Release deployments. It includes a NextJS frontend and two .NET backend services.

## Screenshots

### Frontend Dashboard
![Frontend Dashboard](docs/images/frontend-dashboard.png)

*Modern dashboard showing deployment status, backend service health, and system information.*

### Argo Rollouts - Canary Deployment
![Argo Rollouts UI](docs/images/argo-rollouts-ui.png)

*Argo Rollouts dashboard showing canary deployment steps, traffic weights, and revision history.*

## Architecture

The project follows a tool-agnostic architecture where the deployment logic is decoupled from the application code.

```mermaid
flowchart TB
    subgraph ArgoCD["ArgoCD"]
        RootApp["Root App"]
        subgraph Groups["Groups"]
            FrontendGroup["Frontend"]
            BackendGroup["Backend"]
        end
        subgraph Apps["Apps"]
            FrontendApps["Frontend Apps"]
            BackendApps["Backend Apps"]
        end
        RootApp --> Groups
        Groups --> Apps
        FrontendGroup --> FrontendApps
        BackendGroup --> BackendApps
    end

    subgraph HelmCharts["Helm Charts"]
        GenericChart["Generic Shared Chart<br/>Deployment/Rollout, Service, Ingress, Secret"]
        NextJS["NextJS<br/>Frontend"]
        DotNetSvc1[".NET Svc 1<br/>Backend"]
        DotNetSvc2[".NET Svc 2<br/>Backend"]
        GenericChart --> NextJS
        GenericChart --> DotNetSvc1
        GenericChart --> DotNetSvc2
    end

    ArgoCD --> HelmCharts
```

- **`applications/`**: Contains the source code for the NextJS frontend and .NET backend services.
- **`helm-charts/`**: A single, abstract Helm chart capable of deploying any microservice. It uses service-specific value files stored in `helm-charts/applications/`.
- **`argocd/`**: Orchestrates the entire stack using a hierarchical App of Apps pattern.
  - **Root**: `root-app.yaml` points to the group layer.
  - **Groups**: `argocd/groups/` contains definitions for `frontend` and `backend` clusters.
  - **Apps**: `argocd/frontend/` and `argocd/backend/` contain the individual application manifests.

## Key Features

- **Abstract Helm Chart**: One chart to rule them all. No redundant boilerplate.
- **Argo Rollouts**: Native Canary Release support with automated steps and weights.
- **Hierarchical Visibility**: Organize your infrastructure into logical layers (Frontend vs Backend).
- **Multi-Stack Support**: Includes examples for NextJS (Node.js) and .NET 8.0/9.0.
- **GitLab Registry Integration**: Built-in support for private container registries.
- **Progressive Delivery**: Automated traffic shifting during deployments.

## Canary Deployment Flow

```mermaid
flowchart TD
    A["Developer pushes new image<br/>e.g., v1.0.1"] --> B["Update image tag in<br/>helm-charts/applications/nextjs-frontend.yaml"]
    B --> C["Git commit and push"]
    C --> D["ArgoCD detects change and syncs"]
    D --> E["Argo Rollouts starts canary deployment"]
    
    E --> F["Step 1: 20% traffic"]
    F --> G["Pause 30s"]
    G --> H["Step 2: 50% traffic"]
    H --> I["Pause 30s"]
    I --> J["Step 3: 100% traffic"]
    J --> K["Deployment Complete"]
```

## Getting Started

### Prerequisites

- Kubernetes Cluster (Kind, Minikube, Docker Desktop, or Cloud)
- ArgoCD installed
- Argo Rollouts controller installed
- Docker (for building images)
- kubectl and argocd CLI

### Quick Start

1. **Clone the repository:**
   ```bash
   git clone https://gitlab.com/yagizkambak/canary-release-mangement-with-gitops.git 
   ## or
   git clone https://github.com/yagizkambak/canary-release-mangement-with-gitops.git
   cd canary-release-mangement-with-gitops
   ```

2. **Build and push images:**
   ```bash
   docker build -t <your-registry>/nextjs-frontend:v1.0.0 ./applications/nextjs-frontend
   docker push <your-registry>/nextjs-frontend:v1.0.0
   ```

3. **Apply the root application:**
   ```bash
   kubectl apply -f argocd/root-app.yaml
   ```

4. **Watch the magic happen:**
   ```bash
   kubectl argo rollouts get rollout nextjs-frontend -n frontend --watch
   ```

### Triggering a Canary Release

1. Make changes to your application
2. Build and push a new image version (e.g., `v1.0.1`)
3. Update the image tag in `helm-charts/applications/nextjs-frontend.yaml`
4. Commit and push to Git
5. ArgoCD will automatically sync and Argo Rollouts will start the canary deployment

## Tech Stack

| Component | Technology |
|-----------|------------|
| Frontend | Next.js 16, TypeScript, TailwindCSS |
| Backend Services | .NET 8.0/9.0 |
| Container Registry | GitLab Container Registry |
| GitOps | ArgoCD |
| Progressive Delivery | Argo Rollouts |
| Ingress | NGINX Ingress Controller |
| Package Manager | Helm 3 |

## Contributors

See [CONTRIBUTING](./CONTRIBUTING) for project authors.