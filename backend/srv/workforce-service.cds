using { workforce as db } from '../db/schema';

service WorkforceService {

    entity Employees
        as projection on db.Employees;

    entity Shifts
        as projection on db.Shifts;

    entity FatigueAlerts
        as projection on db.FatigueAlerts;
}