import QRCode from 'qrcode';

export interface UPIDetails {
  vpa: string;
  payeeName: string;
  amount: number;
  transactionNote: string; // e.g. "Booking BDAY-82914"
}

export function buildUPIIntentURI(details: UPIDetails): string {
  const { vpa, payeeName, amount, transactionNote } = details;
  const cleanVpa = vpa.trim();
  const encodedName = encodeURIComponent(payeeName.trim());
  const encodedNote = encodeURIComponent(transactionNote.trim());
  const formattedAmount = amount.toFixed(2);

  return `upi://pay?pa=${cleanVpa}&pn=${encodedName}&am=${formattedAmount}&tn=${encodedNote}&cu=INR`;
}

export async function generateUPIQRCodeDataUrl(details: UPIDetails): Promise<string> {
  const uri = buildUPIIntentURI(details);
  return await QRCode.toDataURL(uri, {
    errorCorrectionLevel: 'M',
    margin: 2,
    width: 320,
    color: {
      dark: '#1e1b4b', // deep indigo
      light: '#ffffff',
    },
  });
}
