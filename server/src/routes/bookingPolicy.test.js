import test from 'node:test';
import assert from 'node:assert/strict';
import {buildBooking, assertTransition, normalizeReference, occupiedOnly} from './bookingPolicy.js';
const bus={id:'B1',name:'Test',from:'A',to:'B',time:'09:00',type:'Seater',price:250,seats:40};
const auth={email:'passenger@example.test',user:{name:'Passenger'},isAdmin:false};
const req={id:'TKT123',userId:auth.email,date:'2030-01-03',seats:[{num:1,name:'Passenger',age:25}],utr:'abc123',total:1,status:'Active'};
const now=new Date('2030-01-01T00:00:00Z');
test('server controls fare, identity and payment status',()=>{
 const b=buildBooking(req,bus,auth,now);
 assert.equal(b.total,250);assert.equal(b.status,'PendingApproval');assert.equal(b.utr,'ABC123');
 assert.equal(b.busId,'B1');assert.equal(b.userName,'Passenger');
});
test('reject duplicate, fractional, out-of-range seats, invalid dates and invalid references',()=>{
 for(const patch of [{seats:[req.seats[0],req.seats[0]]},{seats:[{...req.seats[0],num:1.5}]},
   {seats:[{...req.seats[0],num:41}]},{date:'2030-02-30'},{date:'2029-12-31'},{utr:'N/A'},{userId:'other'}])
  assert.throws(()=>buildBooking({...req,...patch},bus,auth,now));
});
test('only admins approve pending bookings; cancelled bookings stay cancelled',()=>{
 assert.throws(()=>assertTransition('PendingApproval','Active',false));
 assert.doesNotThrow(()=>assertTransition('PendingApproval','Active',true));
 assert.doesNotThrow(()=>assertTransition('Active','Cancelled',false));
 assert.throws(()=>assertTransition('Cancelled','Active',true));
});
test('public availability redacts customer and payment details',()=>{
 const view=occupiedOnly(buildBooking(req,bus,auth,now));
 assert.deepEqual(view,{busId:'B1',date:req.date,status:'PendingApproval',seats:[{num:1,gender:'Other'}]});
 assert.equal(normalizeReference('  abc123 '),'ABC123');
});
