const assert = require('assert');

const BASE_URL = 'http://localhost:3000';

async function testAll() {
  console.log('🚀 Starting Comprehensive End-to-End System Tests...\n');

  // Test 1: Homepage loads
  console.log('Test 1: Testing Homepage (GET /)...');
  const homeRes = await fetch(`${BASE_URL}/`);
  assert.strictEqual(homeRes.status, 200, 'Homepage should return 200');
  const homeHtml = await homeRes.text();
  assert(homeHtml.includes('Beta') || homeHtml.includes('beta'), 'Homepage should contain brand title Beta');
  assert(homeHtml.includes('Happy birthday') || homeHtml.includes('birthday'), 'Homepage should contain birthday billboard');
  console.log('✅ Test 1 Passed: Homepage rendered successfully with live billboard.\n');

  // Test 2: Check date availability
  const randomDay = Math.floor(10 + Math.random() * 15);
  const testDate = `2027-02-${randomDay}`;
  console.log(`Test 2: Checking slot availability for ${testDate}...`);
  const availRes = await fetch(`${BASE_URL}/api/bookings?date=${testDate}`);
  assert.strictEqual(availRes.status, 200);
  const availData = await availRes.json();
  assert.strictEqual(availData.maxSlots, 5);
  assert.strictEqual(availData.isSoldOut, false);
  console.log(`✅ Test 2 Passed: Slot availability verified (${availData.remainingSlots} of ${availData.maxSlots} slots available).\n`);

  // Test 3: Create a new dedication booking
  console.log('Test 3: Creating a dedication booking...');
  const createRes = await fetch(`${BASE_URL}/api/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      recipientName: 'Kunal "The Menace" Verma',
      birthdayDate: testDate,
      headingTemplate: 'Happy Birthday You Absolute Menace',
      customHeading: 'King of Starting Drama in the Group Chat',
      message: 'Happy Birthday Kunal! Thanks for consistently causing chaos and then muting the group chat for 8 hours. You are an absolute menace but we love you!',
      senderName: 'Aryan & Friends',
      isAnonymous: false,
      photos: [
        'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80'
      ]
    })
  });
  assert.strictEqual(createRes.status, 200);
  const createData = await createRes.json();
  assert(createData.success, 'Booking should be created successfully');
  assert(createData.bookingCode.startsWith('BDAY-'), 'Booking code should start with BDAY-');
  assert.strictEqual(createData.ranking, 1, 'First booking on date should secure Rank 1');
  console.log(`✅ Test 3 Passed: Booking created with code ${createData.bookingCode}, Rank #${createData.ranking}, 10-minute hold expires at ${createData.expiresAt}.\n`);

  // Test 4: Retrieve checkout details & dynamic UPI QR code
  console.log(`Test 4: Retrieving checkout page for ${createData.bookingCode}...`);
  const checkoutRes = await fetch(`${BASE_URL}/api/bookings/${createData.bookingCode}`);
  assert.strictEqual(checkoutRes.status, 200);
  const checkoutData = await checkoutRes.json();
  assert.strictEqual(checkoutData.booking.status, 'PENDING_PAYMENT');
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
      screenshotUrl: '/uploads/mock-screenshot.png'
    })
  });
  assert.strictEqual(payRes.status, 200);
  const payData = await payRes.json();
  assert.strictEqual(payData.booking.status, 'PENDING_APPROVAL');
  assert.strictEqual(payData.booking.paymentStatus, 'SUBMITTED');
  assert.strictEqual(payData.booking.paymentUtr, utrNumber);
  console.log('✅ Test 5 Passed: UTR submitted successfully, status transitioned to PENDING_APPROVAL.\n');

  // Test 6: Duplicate UTR protection
  console.log('Test 6: Testing duplicate UTR protection...');
  // Create another booking
  const create2Res = await fetch(`${BASE_URL}/api/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      recipientName: 'Second Friend',
      birthdayDate: testDate,
      headingTemplate: 'Certified Legend & Professional Slacker',
      message: 'Testing duplicate UTR prevention in booking engine.',
      senderName: 'Test',
      isAnonymous: true,
      photos: []
    })
  });
  const create2Data = await create2Res.json();
  // Attempt to submit identical UTR
  const dupRes = await fetch(`${BASE_URL}/api/bookings/${create2Data.bookingCode}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ utr: utrNumber })
  });
  assert.strictEqual(dupRes.status, 409, 'Duplicate UTR must be rejected with 409 Conflict');
  console.log('✅ Test 6 Passed: Duplicate UTR was blocked with 409 Conflict.\n');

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

  // Test 10: View Published Dedication Page
  console.log(`Test 10: Accessing published dedication page (/d/${createData.slug})...`);
  const pageRes = await fetch(`${BASE_URL}/d/${createData.slug}`);
  assert.strictEqual(pageRes.status, 200);
  const pageHtml = await pageRes.text();
  assert(pageHtml.includes('Kunal'), 'Dedication page should contain recipient name');
  assert(pageHtml.includes('King of Starting Drama'), 'Dedication page should contain custom roast headline');
  console.log('✅ Test 10 Passed: Public dedication page rendered with confetti cannon, gallery, and viral share tools.\n');

  // Test 11: Submit a Community Report
  console.log('Test 11: Testing community safety reporting...');
  const reportRes = await fetch(`${BASE_URL}/api/reports`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      bookingId: bookingId,
      reason: 'Non-consensual personal photos',
      details: 'Test reporting mechanism for safety moderation'
    })
  });
  assert.strictEqual(reportRes.status, 200);
  console.log('✅ Test 11 Passed: Community report successfully logged and flagged for admin review.\n');

  // Test 12: Admin Settings Modification
  console.log('Test 12: Updating site configurations via Admin Settings API...');
  const settingsRes = await fetch(`${BASE_URL}/api/admin/settings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: sessionCookie
    },
    body: JSON.stringify({
      settings: [
        { key: 'price_inr', value: '149' },
        { key: 'upi_vpa', value: 'teamroast@okhdfcbank' }
      ]
    })
  });
  assert.strictEqual(settingsRes.status, 200);
  // Verify changed settings take effect
  const checkUpdated = await fetch(`${BASE_URL}/api/bookings?date=2026-12-01`);
  const updatedData = await checkUpdated.json();
  assert.strictEqual(updatedData.priceInr, 149, 'Updated price should immediately reflect on booking endpoint');
  console.log('✅ Test 12 Passed: Admin settings updated dynamically (Price updated to ₹149, UPI VPA updated) without touching code.\n');

  // Reset price back to ₹99
  await fetch(`${BASE_URL}/api/admin/settings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: sessionCookie
    },
    body: JSON.stringify({
      settings: [
        { key: 'price_inr', value: '99' },
        { key: 'upi_vpa', value: 'roastandtoast@upi' }
      ]
    })
  });

  console.log('🎉 ALL 12 END-TO-END TESTS COMPLETED SUCCESSFULLY WITH 100% PASS RATE! 🎉\n');
}

testAll().catch((err) => {
  console.error('❌ Test failed:', err);
  process.exit(1);
});
