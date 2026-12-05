export type DocumentType =
  | 'Invoice'
  | 'Application form'
  | 'Purchase order'
  | 'Supporting document'

export type DocumentReviewStatus =
  | 'Needs Review'
  | 'Reviewed'
  | 'Needs Correction'
  | 'Approved'
  | 'Rejected'

export interface ExtractedFields {
  documentNumber: string
  partyName: string
  documentDate: string
  dueDate: string
  referenceCode: string
  subtotal: string
  tax: string
  totalAmount: string
}

export interface DocumentValidationIssue {
  field: keyof ExtractedFields | 'consistency'
  severity: 'error' | 'warning'
  message: string
}

export interface SyntheticDocumentRecord {
  id: string
  fileName: string
  type: DocumentType
  receivedAt: string
  reviewStatus: DocumentReviewStatus
  reviewerNote?: string
  sourceLines: { label: string; value: string }[]
  extracted: ExtractedFields
}

export function validateDocumentFields(
  docType: DocumentType,
  fields: ExtractedFields
): DocumentValidationIssue[] {
  const issues: DocumentValidationIssue[] = []

  if (!fields.documentNumber.trim()) {
    issues.push({
      field: 'documentNumber',
      severity: 'error',
      message: `${docType === 'Invoice' ? 'Invoice number' : 'Document number'} must not be empty.`,
    })
  }

  if (!fields.partyName.trim()) {
    issues.push({
      field: 'partyName',
      severity: 'error',
      message:
        docType === 'Application form'
          ? 'Applicant name must not be empty.'
          : 'Supplier / counterparty name must not be empty.',
    })
  }

  if (!fields.referenceCode.trim()) {
    issues.push({
      field: 'referenceCode',
      severity: 'error',
      message: 'Required reference field (PO / Case / Department code) is missing.',
    })
  }

  const datePattern = /^\d{4}-\d{2}-\d{2}$/
  const docDateObj = datePattern.test(fields.documentDate)
    ? new Date(`${fields.documentDate}T00:00:00Z`)
    : null
  if (!docDateObj || Number.isNaN(docDateObj.getTime())) {
    issues.push({
      field: 'documentDate',
      severity: 'error',
      message: 'Document date must be a valid YYYY-MM-DD date.',
    })
  }

  if (fields.dueDate.trim()) {
    const dueDateObj = datePattern.test(fields.dueDate)
      ? new Date(`${fields.dueDate}T00:00:00Z`)
      : null
    if (!dueDateObj || Number.isNaN(dueDateObj.getTime())) {
      issues.push({
        field: 'dueDate',
        severity: 'error',
        message: 'Due / effective date must be a valid YYYY-MM-DD date.',
      })
    } else if (docDateObj && dueDateObj < docDateObj) {
      issues.push({
        field: 'dueDate',
        severity: 'error',
        message: 'Inconsistent dates: Due date cannot be earlier than the document date.',
      })
    }
  }

  if (docType === 'Invoice' || docType === 'Purchase order') {
    const total = Number.parseFloat(fields.totalAmount)
    const subtotal = Number.parseFloat(fields.subtotal)
    const tax = Number.parseFloat(fields.tax || '0')

    if (Number.isNaN(total) || total <= 0) {
      issues.push({
        field: 'totalAmount',
        severity: 'error',
        message: 'Total amount must be greater than zero.',
      })
    }

    if (
      !Number.isNaN(subtotal) &&
      !Number.isNaN(tax) &&
      !Number.isNaN(total) &&
      Math.abs(subtotal + tax - total) > 0.01
    ) {
      issues.push({
        field: 'consistency',
        severity: 'error',
        message: `Inconsistent amounts: Subtotal (${subtotal.toFixed(2)}) + Tax (${tax.toFixed(2)}) equals ${(subtotal + tax).toFixed(2)}, which does not match Total (${total.toFixed(2)}).`,
      })
    }
  }

  return issues
}

export function createInitialDocuments(): SyntheticDocumentRecord[] {
  return [
    {
      id: 'DOC-401',
      fileName: 'Northbridge_Supply_INV-8812.pdf',
      type: 'Invoice',
      receivedAt: '09:15 today',
      reviewStatus: 'Needs Review',
      sourceLines: [
        { label: 'Vendor Header', value: 'Northbridge Office Supply Ltd.' },
        { label: 'Printed Invoice #', value: 'INV-8812' },
        { label: 'PO Reference', value: 'PO-2026-310' },
        { label: 'Invoice Date', value: '2026-11-28' },
        { label: 'Payment Due', value: '2026-12-28' },
        { label: 'Line Items Subtotal', value: '$1,240.00' },
        { label: 'Tax (10%)', value: '$124.00' },
        { label: 'Invoice Total', value: '$1,364.00' },
      ],
      extracted: {
        documentNumber: 'INV-8812',
        partyName: 'Northbridge Office Supply Ltd.',
        documentDate: '2026-11-28',
        dueDate: '2026-12-28',
        referenceCode: 'PO-2026-310',
        subtotal: '1240.00',
        tax: '124.00',
        totalAmount: '1364.00',
      },
    },
    {
      id: 'DOC-402',
      fileName: 'Harbor_Freight_INV-9044.pdf',
      type: 'Invoice',
      receivedAt: '09:42 today',
      reviewStatus: 'Needs Review',
      sourceLines: [
        { label: 'Vendor Header', value: 'Harbor Regional Freight' },
        { label: 'Printed Invoice #', value: 'INV-9044' },
        { label: 'PO Reference', value: 'PO-2026-318' },
        { label: 'Invoice Date', value: '2026-12-01' },
        { label: 'Payment Due', value: '2026-12-15' },
        { label: 'Freight Charges', value: '$850.00' },
        { label: 'Tax', value: '$85.00' },
        { label: 'Printed Total', value: '$935.00' },
      ],
      extracted: {
        documentNumber: 'INV-9044',
        partyName: 'Harbor Regional Freight',
        documentDate: '2026-12-01',
        dueDate: '2026-12-15',
        referenceCode: 'PO-2026-318',
        subtotal: '850.00',
        tax: '85.00',
        totalAmount: '995.00', // Intentional synthetic extraction mismatch ($995 vs $935)
      },
    },
    {
      id: 'DOC-403',
      fileName: 'Supplier_Onboarding_Form_M_Kerr.pdf',
      type: 'Application form',
      receivedAt: '10:05 today',
      reviewStatus: 'Needs Correction',
      reviewerNote: 'Missing Department / Cost Centre reference code.',
      sourceLines: [
        { label: 'Form Title', value: 'New Trade Account Application' },
        { label: 'Form Number', value: 'APP-719' },
        { label: 'Applicant', value: 'Kerr Packaging & Crates' },
        { label: 'Submission Date', value: '2026-12-02' },
        { label: 'Cost Centre Ref', value: '[Blank on scan]' },
      ],
      extracted: {
        documentNumber: 'APP-719',
        partyName: 'Kerr Packaging & Crates',
        documentDate: '2026-12-02',
        dueDate: '',
        referenceCode: '',
        subtotal: '0.00',
        tax: '0.00',
        totalAmount: '0.00',
      },
    },
    {
      id: 'DOC-404',
      fileName: 'PO-2026-325_ColdStorage_Equipment.pdf',
      type: 'Purchase order',
      receivedAt: '10:30 today',
      reviewStatus: 'Needs Review',
      sourceLines: [
        { label: 'Purchase Order #', value: 'PO-2026-325' },
        { label: 'Supplier', value: 'Alder Thermal Systems' },
        { label: 'Issue Date', value: '2026-12-03' },
        { label: 'Expected Delivery', value: '2026-11-29' },
        { label: 'Department Code', value: 'DEPT-LOG-02' },
        { label: 'Subtotal', value: '$2,100.00' },
        { label: 'Tax', value: '$210.00' },
        { label: 'Order Total', value: '$2,310.00' },
      ],
      extracted: {
        documentNumber: 'PO-2026-325',
        partyName: 'Alder Thermal Systems',
        documentDate: '2026-12-03',
        dueDate: '2026-11-29', // Intentional date inconsistency: delivery earlier than issue
        referenceCode: 'DEPT-LOG-02',
        subtotal: '2100.00',
        tax: '210.00',
        totalAmount: '2310.00',
      },
    },
    {
      id: 'DOC-405',
      fileName: 'Insurance_Certificate_Cert2026.pdf',
      type: 'Supporting document',
      receivedAt: 'Yesterday',
      reviewStatus: 'Approved',
      reviewerNote: 'Verified coverage dates and policy reference.',
      sourceLines: [
        { label: 'Certificate #', value: 'CERT-2026-44B' },
        { label: 'Issued To', value: 'Midland Courier Partners' },
        { label: 'Effective Date', value: '2026-01-01' },
        { label: 'Expiry Date', value: '2026-12-31' },
        { label: 'Vendor Ref', value: 'SUP-MID-09' },
      ],
      extracted: {
        documentNumber: 'CERT-2026-44B',
        partyName: 'Midland Courier Partners',
        documentDate: '2026-01-01',
        dueDate: '2026-12-31',
        referenceCode: 'SUP-MID-09',
        subtotal: '0.00',
        tax: '0.00',
        totalAmount: '0.00',
      },
    },
    {
      id: 'DOC-406',
      fileName: 'Unnumbered_Draft_Invoice.pdf',
      type: 'Invoice',
      receivedAt: 'Yesterday',
      reviewStatus: 'Needs Review',
      sourceLines: [
        { label: 'Supplier', value: 'Peak IT Maintenance' },
        { label: 'Invoice #', value: '[Unreadable / Missing]' },
        { label: 'Reference', value: 'MNT-2026-11' },
        { label: 'Date', value: '2026-12-04' },
        { label: 'Amount', value: '$0.00' },
      ],
      extracted: {
        documentNumber: '',
        partyName: 'Peak IT Maintenance',
        documentDate: '2026-12-04',
        dueDate: '2026-12-18',
        referenceCode: 'MNT-2026-11',
        subtotal: '0.00',
        tax: '0.00',
        totalAmount: '0.00',
      },
    },
  ]
}
