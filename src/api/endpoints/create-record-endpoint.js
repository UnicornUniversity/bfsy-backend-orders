import controller from '../../controller/create-record-controller.js';
import schema from '../validation/create-record-validation.js';
export default {method:'post',path:'/orders',policy:'editor',schema:schema,controller};
