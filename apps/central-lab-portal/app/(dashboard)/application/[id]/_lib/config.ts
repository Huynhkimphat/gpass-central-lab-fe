// Cache tags for application detail data
export const APPLICATION_DETAIL_CACHE_TAG = 'application-detail';

// Cache tags for comment data
export const COMMENT_CACHE_TAG = 'application-comments';

// Cache tags for document review
export const DOCUMENT_REVIEW_CACHE_TAG = 'document-review';

// File type detection
export const PDF_MIME_TYPES = ['application/pdf'];
export const IMAGE_MIME_TYPES = ['image/png', 'image/jpeg', 'image/jpg'];
export const CSV_MIME_TYPES = ['text/csv', 'application/vnd.ms-excel'];

// Comment input constraints
export const MAX_COMMENT_LENGTH = 2000;

// File upload constraints
export const MAX_ATTACHMENT_SIZE = 5 * 1024 * 1024; // 5MB
export const ACCEPTED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/jpg'];
export const ACCEPTED_IMAGE_EXTENSIONS = '.png,.jpg,.jpeg';

// PDF upload constraints for test results
export const MAX_PDF_SIZE = 10 * 1024 * 1024; // 10MB
export const ACCEPTED_PDF_TYPES = ['application/pdf'];
export const ACCEPTED_PDF_EXTENSIONS = '.pdf';
export const MAX_PDF_FILES = 5;
