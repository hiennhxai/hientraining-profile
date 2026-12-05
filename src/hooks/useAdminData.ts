import { useSyncExternalStore } from 'react';
import { defaultAdminData, getAdminData } from '../data/adminStore';

function subscribe(onUpdate: () => void) {
  window.addEventListener('admin_data_updated', onUpdate);
  window.addEventListener('supabase_realtime_update', onUpdate);
  return () => {
    window.removeEventListener('admin_data_updated', onUpdate);
    window.removeEventListener('supabase_realtime_update', onUpdate);
  };
}

export function useAdminData() {
  return useSyncExternalStore(subscribe, getAdminData, () => defaultAdminData);
}
