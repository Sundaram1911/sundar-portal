import { SetMetadata } from '@nestjs/common';

export const ECOM_PUBLIC_KEY = 'ecomPublic';

/**
 * Marks an endpoint as truly public for the e-commerce mobile app.
 * Routes with this decorator will NOT require a JWT token in EcomAuthGuard.
 * Use this ONLY for browsable content like product/category listings.
 */
export const EcomPublic = () => SetMetadata(ECOM_PUBLIC_KEY, true);
