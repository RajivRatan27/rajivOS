/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PERSONAL_BIO } from '../data';

/** Downloads the resume PDF served from /public. */
export function downloadResume() {
  const a = document.createElement('a');
  a.href = PERSONAL_BIO.resumeUrl;
  a.download = 'Rajiv_Ratan_Pydi_Resume.pdf';
  document.body.appendChild(a);
  a.click();
  a.remove();
}
