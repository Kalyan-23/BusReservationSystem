/** Trusted server-side booking rules; independent of Express and MongoDB. */
export function invalid(message, status = 400) {
  return Object.assign(new Error(message), {status});
}
const str = value => typeof value === 'string' ? value.trim() : '';
export function normalizeReference(value) {
  const ref = str(value);
  if (!/^[A-Za-z0-9-]{6,64}$/.test(ref)) throw invalid('Enter a valid payment reference (6–64 letters, digits or hyphens).');
  return ref.toUpperCase();
}
export function buildBooking(request, bus, auth, now = new Date()) {
  if (!bus) throw invalid('Bus not found.', 404);
  if (auth.isAdmin || request.userId !== auth.email) throw invalid('Only the authenticated passenger can book.', 403);
  if (!/^[A-Za-z0-9_-]{3,80}$/.test(str(request.id))) throw invalid('Invalid ticket identifier.');
  const date = str(request.date);
  const day = new Date(date + 'T00:00:00Z');
  const today = now.toLocaleDateString('en-CA', {timeZone:'Asia/Kolkata'});
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(day.valueOf()) ||
      day.toISOString().slice(0,10) !== date || date < today) throw invalid('Choose a valid departure date today or later.');
  if (!Array.isArray(request.seats) || request.seats.length < 1 || request.seats.length > 8) {
    throw invalid('Choose between 1 and 8 seats.');
  }
  const capacity = Number(bus.seats), price = Number(bus.price);
  if (!Number.isSafeInteger(capacity) || capacity < 1 || !Number.isFinite(price) || price < 0) {
    throw invalid('Bus fare or capacity is invalid.');
  }
  const used = new Set();
  const seats = request.seats.map(seat => {
    const num = Number(seat?.num);
    if (!Number.isInteger(num) || num < 1 || num > capacity || used.has(num))
      throw invalid('Seat numbers must be distinct and within the bus capacity.');
    used.add(num);
    const name = str(seat.name);
    if (!name || name.length > 100 || /[<>]/.test(name)) throw invalid('Enter a valid passenger name.');
    const age = seat.age === 'N/A' || seat.age === '' ? 'N/A' : Number(seat.age);
    if (age !== 'N/A' && (!Number.isInteger(age) || age < 1 || age > 120)) throw invalid('Enter a valid passenger age.');
    const gender = ['Male','Female','Other'].includes(seat.gender) ? seat.gender : 'Other';
    return {num,name,age,gender,deck:num <= Math.ceil(capacity/2) ? 'Lower' : 'Upper'};
  });
  return {id:request.id,userId:auth.email,userName:auth.user.name,busId:bus.id,busName:bus.name,
    from:bus.from,to:bus.to,time:bus.time,type:bus.type,date,seats,
    pricePerSeat:price,total:Math.round(price*seats.length*100)/100,
    utr:normalizeReference(request.utr),status:'PendingApproval',bookedAt:now.toISOString()};
}
export function assertTransition(current, next, isAdmin) {
  if (current === next) return;
  if (current === 'Cancelled') throw invalid('Cancelled bookings cannot be reactivated.', 409);
  if (next === 'Cancelled' && ['PendingApproval','Active'].includes(current)) return;
  if (next === 'Active' && current === 'PendingApproval' && isAdmin) return;
  throw invalid('Only an administrator may approve a pending payment.', 403);
}
export function occupiedOnly(booking) {
  return {busId:booking.busId,date:booking.date,status:booking.status,
    seats:(booking.seats||[]).map(seat=>({num:seat.num,gender:'Other'}))};
}
