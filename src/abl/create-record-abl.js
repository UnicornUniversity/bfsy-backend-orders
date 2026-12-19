import schema from '../api/validation/create-record-validation.js';
import { validate } from '../api/validation/validate.js';
import { randomUUID } from 'node:crypto';
import { fail } from '../shared/error.js';
import { visible } from './access.js';
export default function execute({store,session,type},{user,token,body,id}){if(!session)fail(401,'UNAUTHENTICATED');user=session.authenticate('Bearer '+(token||'')).user;if(!user||user.role!=='editor')fail(403,'FORBIDDEN');validate(schema,body);return store.transact(tx=>{const record={id:randomUUID(),ownerId:user.name,createdAt:new Date().toISOString()};const item=tx.findItem(body.itemId);if(!item)fail(404,'NOT_FOUND');if(item.stock<body.quantity)fail(409,'INSUFFICIENT_STOCK');item.stock-=body.quantity;Object.assign(record,{itemId:item.id,quantity:body.quantity,unitPrice:item.price,status:'created'});tx.addRecord(record);return {status:201,data:record}});}
