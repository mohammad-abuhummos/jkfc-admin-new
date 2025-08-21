export const dictionaries = {
  en: {
    adminPanel: "Admin Panel",
    dashboard: "Dashboard",
    users: "Users",
    players: "Players",
    groups: "Groups",
    courses: "Courses",
    registrations: "Registrations",
    tryouts: "Tryouts",
    payments: "Payments",
    attendance: "Attendance",
    uniforms: "Uniforms",
    collapse: "Collapse",
    motto: "We Play As One!",
    lastMonth: "Last Month",
    username: "Username",
    password: "Password",
    enterUsername: "Enter username",
    enterPassword: "Enter password",
    signIn: "Sign in",
    signingIn: "Signing in…",
  },
  ar: {
    adminPanel: "لوحة التحكم",
    dashboard: "لوحة التحكم",
    users: "المستخدمون",
    players: "اللاعبون",
    groups: "المجموعات",
    courses: "الدورات",
    registrations: "التسجيلات",
    tryouts: "التجارب",
    payments: "المدفوعات",
    attendance: "الحضور",
    uniforms: "الزي",
    collapse: "طي",
    motto: "نلعب كفريق واحد!",
    lastMonth: "الشهر الماضي",
    username: "اسم المستخدم",
    password: "كلمة المرور",
    enterUsername: "أدخل اسم المستخدم",
    enterPassword: "أدخل كلمة المرور",
    signIn: "تسجيل الدخول",
    signingIn: "جارٍ تسجيل الدخول…",
  },
};

export function getDictionary(language = "en") {
  return dictionaries[language] ?? dictionaries.en;
}



