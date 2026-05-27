namespace workforce;

entity Employees {

    key ID          : UUID;

    employeeName    : String(100);

    department      : String(100);

    role            : String(50);

    fatigueLevel    : Integer;

    status          : String(30);
}

entity Shifts {

    key ID          : UUID;

    employeeName    : String(100);

    shiftType       : String(50);

    shiftDate       : Date;

    hours           : Integer;

    fatigueRisk     : Integer;

    status          : String(30);
}

entity FatigueAlerts {

    key ID          : UUID;

    employeeName    : String(100);

    riskLevel       : String(30);

    consecutiveDays : Integer;

    overtimeHours   : Integer;

    alertStatus     : String(30);
}