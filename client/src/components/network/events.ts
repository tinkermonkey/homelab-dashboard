import type { NetworkEvent } from '@homelab/shared';

// The network events other than the alert stream's SECURITY ones: those are
// the IPS detections, which the security panel lists on their own.
export const otherEvents = (events: NetworkEvent[]) => events.filter(e => e.category !== 'SECURITY');
