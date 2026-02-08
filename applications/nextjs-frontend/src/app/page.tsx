'use client';

import { useEffect, useState } from 'react';

interface ServiceStatus {
  name: string;
  url: string;
  status: 'loading' | 'healthy' | 'unhealthy';
  responseTime?: number;
  message?: string;
}

interface SystemInfo {
  version: string;
  environment: string;
  podName: string;
  namespace: string;
}

export default function Home() {
  const [services, setServices] = useState<ServiceStatus[]>([
    { name: 'Backend Service 1', url: process.env.NEXT_PUBLIC_BACKEND_1_URL || '/api/health/service1', status: 'loading' },
    { name: 'Backend Service 2', url: process.env.NEXT_PUBLIC_BACKEND_2_URL || '/api/health/service2', status: 'loading' },
  ]);

  const [systemInfo] = useState<SystemInfo>({
    version: process.env.NEXT_PUBLIC_APP_VERSION || 'v1.0.0',
    environment: process.env.NODE_ENV || 'development',
    podName: process.env.HOSTNAME || 'local',
    namespace: process.env.NEXT_PUBLIC_NAMESPACE || 'frontend',
  });

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Simulate health checks (in real app, these would be actual API calls)
    const checkServices = async () => {
      const updatedServices: ServiceStatus[] = services.map((service) => ({
        ...service,
        status: (Math.random() > 0.2 ? 'healthy' : 'unhealthy') as 'healthy' | 'unhealthy',
        responseTime: Math.floor(Math.random() * 100) + 10,
        message: 'OK',
      }));
      setServices(updatedServices);
    };

    checkServices();
    const interval = setInterval(checkServices, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">🚀</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Canary Release Demo</h1>
              <p className="text-sm text-purple-300">GitOps • ArgoCD • Argo Rollouts</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm font-medium border border-green-500/30">
              {systemInfo.version}
            </span>
            <span className="text-white/60 text-sm font-mono">
              {currentTime.toLocaleTimeString()}
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Progressive Delivery
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"> in Action</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            This demo showcases Canary Deployments using ArgoCD and Argo Rollouts.
            Watch traffic shift gradually during deployments.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <StatCard title="Deployment" value="Canary" icon="🎯" color="purple" />
          <StatCard title="Traffic Split" value="100%" icon="📊" color="green" />
          <StatCard title="Replicas" value="3/3" icon="🔄" color="blue" />
          <StatCard title="Health" value="Healthy" icon="💚" color="emerald" />
        </div>

        {/* Backend Services */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-lg">🔗</span>
            Backend Services
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={index} service={service} />
            ))}
          </div>
        </div>

        {/* System Info */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-lg">⚙️</span>
            System Information
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <InfoItem label="Version" value={systemInfo.version} />
            <InfoItem label="Environment" value={systemInfo.environment} />
            <InfoItem label="Pod" value={systemInfo.podName} />
            <InfoItem label="Namespace" value={systemInfo.namespace} />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-white/40 text-sm">
          <p>Built with ❤️ using Next.js, ArgoCD, and Argo Rollouts</p>
          <p className="mt-2">© 2026 Canary Release Demo</p>
        </footer>
      </main>
    </div>
  );
}

function StatCard({ title, value, icon, color }: { title: string; value: string; icon: string; color: string }) {
  const colorClasses: Record<string, string> = {
    purple: 'from-purple-500/20 to-purple-500/5 border-purple-500/30',
    green: 'from-green-500/20 to-green-500/5 border-green-500/30',
    blue: 'from-blue-500/20 to-blue-500/5 border-blue-500/30',
    emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30',
  };

  return (
    <div className={`bg-gradient-to-br ${colorClasses[color]} backdrop-blur-sm rounded-2xl border p-6`}>
      <div className="flex items-center justify-between mb-4">
        <span className="text-3xl">{icon}</span>
      </div>
      <p className="text-white/60 text-sm">{title}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  );
}

function ServiceCard({ service }: { service: ServiceStatus }) {
  const statusColors = {
    loading: 'bg-yellow-500',
    healthy: 'bg-green-500',
    unhealthy: 'bg-red-500',
  };

  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 hover:border-purple-500/50 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-lg font-semibold text-white">{service.name}</h4>
        <div className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${statusColors[service.status]} animate-pulse`}></span>
          <span className="text-sm text-white/60 capitalize">{service.status}</span>
        </div>
      </div>
      <p className="text-sm text-white/40 font-mono mb-2 truncate">{service.url}</p>
      {service.responseTime && (
        <p className="text-sm text-white/60">Response: <span className="text-green-400">{service.responseTime}ms</span></p>
      )}
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white/5 rounded-xl p-4">
      <p className="text-white/40 text-xs uppercase tracking-wider mb-1">{label}</p>
      <p className="text-white font-mono text-sm truncate">{value}</p>
    </div>
  );
}
