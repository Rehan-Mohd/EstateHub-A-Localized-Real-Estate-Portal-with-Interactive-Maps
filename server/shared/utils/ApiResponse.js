import { HTTP_STATUS } from '../constants/index.js';

export class ApiResponse {
  constructor(statusCode = HTTP_STATUS.OK, message = 'Success.', data = null) {
    this.statusCode = statusCode;
    this.success = statusCode < 400;
    this.message = message;
    this.data = data;
  }
}
