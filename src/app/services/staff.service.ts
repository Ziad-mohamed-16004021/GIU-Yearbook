/* =====================================================================
   FILE: src/app/services/staff.service.ts
   WHAT: The only place that knows where staff data comes from.
   WHY:  Exactly the same pattern as student.service.ts. The page asks
         for staff; it never reads JSON files or URLs itself.

   STEP 1: Copy the structure of StudentService and change three things:
           the interface, the JSON file name and the Laravel URL.
   ===================================================================== */
/*
FILE: src/app/services/staff.service.ts
WHAT: Staff data service placeholder.
WHY: Staff data is not needed for the student-card assignment.
*/

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StaffService {}
