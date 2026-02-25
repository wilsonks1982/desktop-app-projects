import { of, } from 'rxjs';
import { configUpdate } from '../../../slices/common/configSlice';

export default function handleConfigUpdate(socketMessage, state) {
  const { configData, } = socketMessage;
  
  return of(
    configUpdate({
      admin: {
       ...configData 
      },
    }),
  );
}