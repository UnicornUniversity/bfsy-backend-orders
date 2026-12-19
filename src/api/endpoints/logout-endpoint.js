import controller from '../../controller/logout-controller.js';
import schema from '../validation/logout-validation.js';
export default {method:'post',path:'/auth/logout',policy:'auth',schema:schema,bodyless:true,controller};
