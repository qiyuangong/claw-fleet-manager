import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ControlUiTab } from './ControlUiTab';
import type { FleetInstance } from '../../types';

vi.mock('../../api/fleet', () => ({
  revealToken: vi.fn(async () => ({ token: 'secret-token' })),
  getPendingDevices: vi.fn(async () => ({ pending: [] })),
  approveDevice: vi.fn(async () => ({ ok: true })),
}));

function renderTab(instance: FleetInstance) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <ControlUiTab instance={instance} />
    </QueryClientProvider>,
  );
}

describe('ControlUiTab', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/');
  });

  it('shows an https localhost gateway URL when direct access uses gateway TLS', async () => {
    renderTab({
      id: 'openclaw-1',
      runtime: 'openclaw',
      mode: 'docker',
      runtimeCapabilities: {
        configEditor: true,
        logs: true,
        rename: true,
        delete: true,
        proxyAccess: true,
        sessions: true,
        plugins: true,
        runtimeAdmin: true,
      },
      status: 'running',
      port: 18789,
      token: 'abc1***f456',
      uptime: 3600,
      cpu: 0,
      memory: { used: 1024, limit: 2048 },
      disk: { config: 1000, workspace: 2000 },
      health: 'healthy',
      image: 'openclaw:local',
      gatewayTlsEnabled: true,
    });

    expect(await screen.findByText('https://localhost:18789/')).toBeTruthy();
  });

  it('keeps an http localhost gateway URL when gateway TLS is disabled', async () => {
    renderTab({
      id: 'openclaw-1',
      runtime: 'openclaw',
      mode: 'docker',
      runtimeCapabilities: {
        configEditor: true,
        logs: true,
        rename: true,
        delete: true,
        proxyAccess: true,
        sessions: true,
        plugins: true,
        runtimeAdmin: true,
      },
      status: 'running',
      port: 18789,
      token: 'abc1***f456',
      uptime: 3600,
      cpu: 0,
      memory: { used: 1024, limit: 2048 },
      disk: { config: 1000, workspace: 2000 },
      health: 'healthy',
      image: 'openclaw:local',
      gatewayTlsEnabled: false,
    });

    expect(await screen.findByText('http://localhost:18789/')).toBeTruthy();
  });
});
