export class ProfileResponseDto {
  /**
   * Unique identifier of the authenticated user
   * @example "b2c3d4e5-f6a7-8b9c-0d1e-2f3a4b5c6d7e"
   */
  id: string;

  /**
   * User email address
   * @example "juan@gmail.com"
   */
  email: string;

  /**
   * List of roles assigned to the user
   * @example ["user"]
   */
  roles: string[];
}
