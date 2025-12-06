import { useContext } from 'react';
import { NotificationContext } from '../context/NotificationContext.jsx';

function useNotification() {
  return useContext(NotificationContext) || { notify: () => {} };
}

export default useNotification;
