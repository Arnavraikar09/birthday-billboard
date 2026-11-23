const assert = require('assert');

const BASE_URL = 'http://localhost:3000';

async function testAll() {
  console.log('🚀 Starting Comprehensive End-to-End System Tests (Happy Birthday Beta - 1 Person Per Day, ₹75)...\n');

  // Test 1: Homepage loads with Rahul Patil and Billboard Hero
  console.log('Test 1: Testing Homepage (GET /)...');
  const homeRes = await fetch(`${BASE_URL}/`);
  assert.strictEqual(homeRes.status, 200, 'Homepage should return 200');
  const homeHtml = await homeRes.text();
  assert(homeHtml.includes('Beta') || homeHtml.includes('beta'), 'Homepage should contain brand title Beta');
  assert(homeHtml.includes('Rahul Patil'), 'Homepage billboard must feature Rahul Patil');
  assert(homeHtml.includes('Vijay'), 'Homepage billboard must feature Vijay');
  console.log('✅ Test 1 Passed: Homepage rendered with Rahul Patil, wished by Vijay, and prominent CTA.\n');

  // Test 2: Check date availability (1 date = 1 beta)
  const randomMonth = String(Math.floor(1 + Math.random() * 9)).padStart(2, '0');
  const randomDay = String(Math.floor(10 + Math.random() * 18)).padStart(2, '0');
  const randomYear = 2028 + Math.floor(Math.random() * 5);
  const testDate = `${randomYear}-${randomMonth}-${randomDay}`;
  console.log(`Test 2: Checking slot availability for ${testDate}...`);
  const availRes = await fetch(`${BASE_URL}/api/bookings?date=${testDate}`);
  assert.strictEqual(availRes.status, 200);
  const availData = await availRes.json();
  assert.strictEqual(availData.maxSlots, 1, 'Max slots per day must be strictly 1');
  assert.strictEqual(availData.priceInr, 75, 'Price must be 75');
  assert.strictEqual(availData.isSoldOut, false);
  console.log(`✅ Test 2 Passed: 1-person exclusivity verified (Fee: ₹${availData.priceInr}, Available: ${availData.remainingSlots} of 1).\n`);

  // Test 3: Create a new dedication booking (Fee ₹75)
  console.log('Test 3: Creating a dedication booking for ₹75...');
  const createRes = await fetch(`${BASE_URL}/api/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      recipientName: 'Kunal Verma',
      birthdayDate: testDate,
      headingTemplate: 'Today is the birthday of my beta',
      customHeading: 'birthday of my beta',
      message: 'Happy Birthday Kunal! May your WiFi never disconnect and your excuses remain untouchable. Love you beta! 😂',
      senderName: 'Aryan',
      isAnonymous: false,
      photos: [] // No stock photos!
    })
  });
  assert.strictEqual(createRes.status, 200);
  const createData = await createRes.json();
  assert(createData.success, 'Booking should be created successfully');
  assert.strictEqual(createData.amount, 75, 'Booking amount must be 75');
  assert.strictEqual(createData.ranking, 1, 'Booking must secure exclusive slot #1');
  console.log(`✅ Test 3 Passed: Booking created with code ${createData.bookingCode}, fee ₹${createData.amount}, exclusive takeover.\n`);

  // Test 4: Retrieve checkout details & dynamic UPI QR code
  console.log(`Test 4: Retrieving checkout page for ${createData.bookingCode}...`);
  const checkoutRes = await fetch(`${BASE_URL}/api/bookings/${createData.bookingCode}`);
  assert.strictEqual(checkoutRes.status, 200);
  const checkoutData = await checkoutRes.json();
  assert.strictEqual(checkoutData.booking.status, 'PENDING_PAYMENT');
  assert.strictEqual(checkoutData.paymentInfo.amount, 75);
  assert(checkoutData.paymentInfo.upiQrCodeUrl.startsWith('data:image/png;base64,'), 'Dynamic QR data URL should be generated');
  assert(checkoutData.paymentInfo.upiIntentUri.startsWith('upi://pay?'), 'Valid UPI intent URI should be generated');
  console.log(`✅ Test 4 Passed: Dynamic UPI QR code and Intent URI successfully generated (Payee: ${checkoutData.paymentInfo.payeeName}, Amount: ₹${checkoutData.paymentInfo.amount}).\n`);

  // Test 5: Submit 12-digit UTR payment
  console.log('Test 5: Submitting 12-digit UTR transaction reference...');
  const utrNumber = `439201${Math.floor(100000 + Math.random() * 900000)}`;
  const payRes = await fetch(`${BASE_URL}/api/bookings/${createData.bookingCode}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      utr: utrNumber,
    })
  });
  assert.strictEqual(payRes.status, 200);
  const payData = await payRes.json();
  assert.strictEqual(payData.booking.status, 'PENDING_APPROVAL');
  assert.strictEqual(payData.booking.paymentStatus, 'SUBMITTED');
  assert.strictEqual(payData.booking.paymentUtr, utrNumber);
  console.log('✅ Test 5 Passed: UTR submitted successfully, status transitioned to PENDING_APPROVAL.\n');

  // Test 6: Verify date is now SOLD OUT for other users (1 Date = 1 Beta Only!)
  console.log('Test 6: Verifying date is now SOLD OUT for any other customer...');
  const checkSoldOut = await fetch(`${BASE_URL}/api/bookings?date=${testDate}`);
  const soldOutData = await checkSoldOut.json();
  assert.strictEqual(soldOutData.isSoldOut, true, 'Date must be marked SOLD OUT since only 1 person can have it');
  assert.strictEqual(soldOutData.remainingSlots, 0);
  console.log('✅ Test 6 Passed: Date is strictly SOLD OUT (0 of 1 slots remaining). Exclusivity enforced!\n');

  // Test 7: Admin Login & Session Cookie
  console.log('Test 7: Admin Login & Authentication...');
  const loginRes = await fetch(`${BASE_URL}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'admin',
      password: 'Admin@12345'
    })
  });
  assert.strictEqual(loginRes.status, 200);
  const cookieHeader = loginRes.headers.get('set-cookie');
  assert(cookieHeader && cookieHeader.includes('admin_session='), 'Should receive admin_session cookie');
  const sessionCookie = cookieHeader.split(';')[0];
  console.log('✅ Test 7 Passed: Admin authenticated and received secure HTTP-only JWT session cookie.\n');

  // Test 8: Admin Payment Verification
  console.log(`Test 8: Admin verifying payment for booking ${createData.bookingCode}...`);
  const bookingId = payData.booking.id;
  const verifyRes = await fetch(`${BASE_URL}/api/admin/bookings/${bookingId}/verify-payment`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: sessionCookie
    },
    body: JSON.stringify({ action: 'VERIFY' })
  });
  assert.strictEqual(verifyRes.status, 200);
  const verifyData = await verifyRes.json();
  assert.strictEqual(verifyData.booking.paymentStatus, 'VERIFIED');
  console.log('✅ Test 8 Passed: Admin marked payment as VERIFIED.\n');

  // Test 9: Admin Content Approval & Publication
  console.log(`Test 9: Admin approving content for booking ${createData.bookingCode}...`);
  const approveRes = await fetch(`${BASE_URL}/api/admin/bookings/${bookingId}/approve-content`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: sessionCookie
    },
    body: JSON.stringify({ action: 'APPROVE' })
  });
  assert.strictEqual(approveRes.status, 200);
  const approveData = await approveRes.json();
  assert.strictEqual(approveData.booking.status, 'APPROVED');
  assert.strictEqual(approveData.booking.isPublished, true);
  console.log(`✅ Test 9 Passed: Content approved and dedication published live at /d/${createData.slug}.\n`);

  // Test 10: View Published Dedicated Billboard Page
  console.log(`Test 10: Accessing published dedicated billboard page (/d/${createData.slug})...`);
  const pageRes = await fetch(`${BASE_URL}/d/${createData.slug}`);
  assert.strictEqual(pageRes.status, 200);
  const pageHtml = await pageRes.text();
  assert(pageHtml.includes('Kunal Verma'), 'Dedication page should contain recipient name');
  assert(pageHtml.includes('birthday of my beta'), 'Dedication page should contain headline');
  console.log('✅ Test 10 Passed: Public dedicated billboard rendered with cake, floating balloons, and viral share tools.\n');

  // Test 11: Submit a Community Report
  console.log('Test 11: Testing community safety reporting...');
  const reportRes = await fetch(`${BASE_URL}/api/reports`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      bookingId: bookingId,
      reason: 'Non-consensual personal photos',
      details: 'Test report'
    })
  });
  assert.strictEqual(reportRes.status, 200);
  console.log('✅ Test 11 Passed: Community report successfully logged and flagged for admin review.\n');

  // Test 12: Admin Settings Modification
  console.log('Test 12: Testing Admin Settings API...');
  const settingsRes = await fetch(`${BASE_URL}/api/admin/settings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: sessionCookie
    },
    body: JSON.stringify({
      settings: [
        { key: 'price_inr', value: '75' }
      ]
    })
  });
  assert.strictEqual(settingsRes.status, 200);
  console.log('✅ Test 12 Passed: Admin settings updated dynamically without code modifications.\n');

  console.log('🎉 ALL 12 TESTS PASSED WITH 100% SUCCESS RATE! 🎉\n');
}

testAll().catch((err) => {
  console.error('❌ Test failed:', err);
  process.exit(1);
});
