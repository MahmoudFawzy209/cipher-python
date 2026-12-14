// بيانات دروس وحلقات قناة شيفرة (33 حلقة مرتبة من الصفر للاحتراف)
const lessons = [
    {
        id: 0,
        title: "الدرس التمهيدي: ما هي البرمجة؟ .. كيف تصنع برنامج؟ 🔥",
        description: "في هذا الفيديو التمهيدي، نتعرف على مفهوم البرمجة، كيف يعمل الكمبيوتر ويفهم لغة الآلة، ولماذا نستخدم لغات البرمجة مثل بايثون لصناعة البرامج والتطبيقات.",
        videoId: "a91CnT-Ct7c",
        thumbnail: "https://img.youtube.com/vi/a91CnT-Ct7c/maxresdefault.jpg",
        filename: "intro_what_is_programming.py",
        infographic: "infographics/1.webp",
        code: `# ========================================================
# الدرس التمهيدي : ما هي البرمجة؟ وكيف يفهم الكمبيوتر لغتنا؟
# ========================================================

# 1. كيف يفهم الكمبيوتر؟
# الحاسوب لا يفهم سوى لغة الإشارات الكهربائية (0 و 1) أو Binary Code.

# 2. لغات البرمجة عالية المستوى (High-Level):
# لغات مثل بايثون (Python) كُتبت بلغة سهلة ومفهومة للإنسان لنستطيع التخاطب مع الجهاز.

# 3. المترجم أو المفسر (Interpreter):
# يقوم بتحويل كود بايثون الذي نكتبه إلى لغة الآلة التي ينفذها المعالج فوراً.

print("مرحباً بك في عالم البرمجة مع لغة بايثون!")
print("الكمبيوتر ينفذ الأوامر سطراً بسطر بدقة وسرعة فائقة.")`
    },
    {
        id: 1,
        title: "الدرس 1: تجهيز محرر الأكواد | طباعة أول سطر كود 🔥",
        description: "في هذا الدرس الأول، نتعرف على كيفية تثبيت لغة بايثون وتجهيز محرر الأكواد VS Code وكتابة أول سطر برمجي باستخدام دالة الطباعة print.",
        videoId: "UEPBHsuZZSU",
        thumbnail: "https://img.youtube.com/vi/UEPBHsuZZSU/hqdefault.jpg",
        filename: "lesson_1_intro.py",
        infographic: "infographics/1.png",
        code: `# print() : دالة طباعة وعرض المخرجات على الشاشة
# Lesson 1 : طباعة أول سطر كود في بايثون

print("Hello World")
print("مرحباً بكم في قناة شيفرة لتعلم بايثون!")`
    },
    {
        id: 2,
        title: "الدرس 2: المتغيرات النصية في لغة بايثون (النصوص Strings)",
        description: "سنتعرف على البيانات النصية (Strings) وكيفية تخزينها في متغير (Variable)، قواعد تسمية المتغيرات، والفرق بين SyntaxError و NameError.",
        videoId: "-GM2v-oXxPw",
        thumbnail: "https://img.youtube.com/vi/-GM2v-oXxPw/hqdefault.jpg",
        filename: "lesson_2_strings.py",
        infographic: "infographics/2.png",
        code: `#_________________ Data Type : أنواع البيانات_____________
# Strings : النصوص 
# syntax : قواعد كتابة الكود 

print("Hello person")

# variables : متغيرات
# Data = value

name = "person"
print(name)

user = 'ahmed'
print(user)`
    },
    {
        id: 3,
        title: "الدرس 3: أنواع المتغيرات الرقمية | الأعداد الصحيحة (Integers)",
        description: "نتعرف في هذا الدرس على المتغيرات الرقمية من نوع الأعداد الصحيحة (int)، وكيفية تعريفها وتخزين الأرقام الصحيحة وإجراء العمليات الأساسية عليها.",
        videoId: "yNL7sYqWFrE",
        thumbnail: "https://img.youtube.com/vi/yNL7sYqWFrE/hqdefault.jpg",
        filename: "lesson_3_integers.py",
        infographic: "infographics/3.png",
        code: `# Integers (int) : المتغيرات الرقمية (الأعداد الصحيحة)

age = 25
year = 2026
temperature = -5

print(age)
print(type(age))  # <class 'int'>`
    },
    {
        id: 4,
        title: "الدرس 4: أنواع المتغيرات الرقمية | الأعداد العشرية (Float)",
        description: "شرح المتغيرات الرقمية من نوع الأعداد العشرية (float) وكيفية التعامل مع الأرقام التي تحتوي على فاصلة عشرية في لغة بايثون.",
        videoId: "B7OVzgOyCQo",
        thumbnail: "https://img.youtube.com/vi/B7OVzgOyCQo/hqdefault.jpg",
        filename: "lesson_4_floats.py",
        infographic: "infographics/4.png",
        code: `# Float : المتغيرات الرقمية (الأعداد العشرية)

price = 99.5
pi = 3.14
weight = 72.8

print(price)
print(type(price))  # <class 'float'>`
    },
    {
        id: 5,
        title: "الدرس 5: العمليات الحسابية في لغة بايثون (Mathematics)",
        description: "كيفية إجراء العمليات الحسابية الأساسية في بايثون مثل الجمع، الطرح، الضرب، القسمة، الأسس، وباقي القسمة.",
        videoId: "b0J0ZOc8WME",
        thumbnail: "https://img.youtube.com/vi/b0J0ZOc8WME/hqdefault.jpg",
        filename: "lesson_5_math.py",
        infographic: "infographics/5.png",
        code: `# Mathematics : العمليات الحسابية في بايثون

x = 10
y = 3

print(x + y)   # Addition (الجمع)
print(x - y)   # Subtraction (الطرح)
print(x * y)   # Multiplication (الضرب)
print(x / y)   # Division (القسمة العادية)
print(x // y)  # Floor Division (القسمة الصحيحة)
print(x % y)   # Modulus (باقي القسمة)
print(x ** y)  # Exponent (الأسس)`
    },
    {
        id: 6,
        title: "الدرس 6: منطق وترتيب العمليات الحسابية | Arithmetic Logic",
        description: "فهم أولويات وترتيب تنفيذ العمليات الحسابية في بايثون (الأقواس، الأسس، الضرب والقسمة، ثم الجمع والطرح).",
        videoId: "0crdxnvPvXk",
        thumbnail: "https://img.youtube.com/vi/0crdxnvPvXk/hqdefault.jpg",
        filename: "lesson_6_arithmetic_logic.py",
        infographic: "infographics/6.png",
        code: `# Operator Precedence : ترتيب أولويات العمليات الحسابية
# 1. ()  : الأقواس
# 2. **  : الأسس
# 3. * / : الضرب والقسمة
# 4. + - : الجمع والطرح

result1 = 10 + 5 * 2
print(result1)  # Output = 20

result2 = (10 + 5) * 2
print(result2)  # Output = 30`
    },
    {
        id: 7,
        title: "الدرس 7: الدمج والإضافة في بايثون | Addition & Concatenation",
        description: "الفرق الجوهري بين عملية الجمع الرياضي للأرقام (Addition) وعملية دمج النصوص معاً (Concatenation) وتجنب خطأ TypeError.",
        videoId: "6QN_F80XRvk",
        thumbnail: "https://img.youtube.com/vi/6QN_F80XRvk/hqdefault.jpg",
        filename: "lesson_7_concatenation.py",
        infographic: "infographics/7.png",
        code: `# Addition vs Concatenation : الفرق بين الجمع والدمج

# Addition : جمع الأرقام
num1 = 20
num2 = 30
print(num1 + num2)  # 50

# Concatenation : دمج النصوص
first_name = "أحمد "
last_name = "محمد"
print(first_name + last_name)

# Numeric Strings : دمج النصوص الرقمية
print("20" + "30")  # 2030`
    },
    {
        id: 8,
        title: "الدرس 8: تحويل أنواع البيانات في بايثون | Data Casting",
        description: "شرح تفصيلي لتحويل أنواع البيانات (Type Conversion) باستخدام دوال int() و float() و str() لتجنب أخطاء العمليات الحسابية.",
        videoId: "OsB4LssMzzQ",
        thumbnail: "https://img.youtube.com/vi/OsB4LssMzzQ/hqdefault.jpg",
        filename: "lesson_8_casting.py",
        infographic: "infographics/8.png",
        code: `# Data Casting : تحويل أنواع البيانات

text_number = "20"
real_number = int(text_number)

print(real_number + 10)  # 30

# float to int : تحويل الرقم العشري إلى عدد صحيح
decimal_num = 15.8
print(int(decimal_num))  # 15

# int to str : تحويل الرقم إلى نص
age = 25
print("عمري هو: " + str(age))`
    },
    {
        id: 9,
        title: "الدرس 9: دالة ()input في بايثون: كيف تجعل برنامجك يتفاعل مع المستخدم؟ 🔥",
        description: "تعلم كيفية جعل البرنامج يسأل المستخدم ويستقبل منه البيانات باستخدام دالة الإدخال input() وكتابة أول برنامج تفاعلي.",
        videoId: "jm6cInUaxzA",
        thumbnail: "https://img.youtube.com/vi/jm6cInUaxzA/hqdefault.jpg",
        filename: "lesson_9_input.py",
        infographic: "infographics/9.png",
        code: `# input() : دالة الإدخال للتفاعل مع المستخدم

user_name = input("ما هو اسمك؟ ")
print("مرحباً بك يا " + user_name + " في عالم بايثون!")

# Note (str) : جميع البيانات الراجعة من دالة الإدخال تكون نصية
print(type(user_name))`
    },
    {
        id: 10,
        title: "الدرس 10: تحويل مُدخلات المستخدم إلى أعداد صحيحة بدون Error",
        description: "كيفية استخدام دالة int() مع دالة input() لاستقبال أرقام من المستخدم وبناء برنامج عملي يحسب العمر أو سنة الميلاد.",
        videoId: "ir8T4j0ig0M",
        thumbnail: "https://img.youtube.com/vi/ir8T4j0ig0M/hqdefault.jpg",
        filename: "lesson_10_input_int.py",
        infographic: "infographics/10.png",
        code: `# int(input()) : تحويل مدخلات المستخدم إلى عدد صحيح

current_year = 2026
age = int(input("أدخل عمرك الحالي: "))

birth_year = current_year - age
print("سنة ميلادك هي:", birth_year)`
    },
    {
        id: 11,
        title: "الدرس 11: تحويل البيانات الرقمية بدالة input | (الجزء الثالث)",
        description: "تطبيقات متقدمة على دالة الإدخال input() مع الأعداد الصحيحة والعشرية لإجراء عمليات حسابية متكاملة من مدخلات المستخدم.",
        videoId: "qgxRxU-HrAA",
        thumbnail: "https://img.youtube.com/vi/qgxRxU-HrAA/hqdefault.jpg",
        filename: "lesson_11_input_part3.py",
        infographic: "infographics/11.png",
        code: `# Calculator : حاسبة جمع رقمين من المستخدم

num1 = float(input("أدخل الرقم الأول: "))
num2 = float(input("أدخل الرقم الثاني: "))

total = num1 + num2
print("مجموع الرقمين هو:", total)`
    },
    {
        id: 12,
        title: "الدرس 12: معامِلات المقارنة في بايثون | Comparison Operators",
        description: "التعرف على معاملات المقارنة (==, !=, >, <, >=, <=) وكيف تعيد قيماً منطقية (True أو False) تمهيداً للجمل الشرطية.",
        videoId: "_vMV2WhYqHE",
        thumbnail: "https://img.youtube.com/vi/_vMV2WhYqHE/hqdefault.jpg",
        filename: "lesson_12_comparison.py",
        infographic: "infographics/12.png",
        code: `# Comparison Operators : معاملات المقارنة

x = 10
y = 5

print(x == y)  # Equal (هل يساوي؟)
print(x != y)  # Not Equal (هل لا يساوي؟)
print(x > y)   # Greater than (هل أكبر من؟)
print(x < y)   # Less than (هل أصغر من؟)
print(x >= 10) # Greater or Equal (أكبر من أو يساوي)`
    },
    {
        id: 13,
        title: "الدرس 13: شرح الجملة الشرطية في بايثون | if condition",
        description: "تعلم كيف تجعل برنامجك يفكر ويتخذ قرارات بناءً على شروط معينة باستخدام جملة if الشرطية وأهمية المسافة البادئة.",
        videoId: "4t-HxWv789w",
        thumbnail: "https://img.youtube.com/vi/4t-HxWv789w/hqdefault.jpg",
        filename: "lesson_13_if_condition.py",
        infographic: "infographics/13.png",
        code: `# if condition : الجملة الشرطية

score = int(input("أدخل درجتك: "))

if score >= 50:
    print("مبروك! لقد نجحت في الاختبار")
    print("تستحق التقدير")`
    },
    {
        id: 14,
        title: "الدرس 14: الجملة الشرطية في بايثون | elif & else",
        description: "توسيع القرارات الشرطية باستخدام elif لاختبار شروط متعددة و else لتنفيذ كود بديل عند عدم تحقق أي شرط.",
        videoId: "zAjB2Gjg2aU",
        thumbnail: "https://img.youtube.com/vi/zAjB2Gjg2aU/hqdefault.jpg",
        filename: "lesson_14_elif_else.py",
        infographic: "infographics/14.png",
        code: `# if / elif / else : الجمل الشرطية المتعددة

degree = int(input("أدخل الدرجة: "))

if degree >= 90:
    print("التقدير: ممتاز")
elif degree >= 80:
    print("التقدير: جيد جداً")
elif degree >= 50:
    print("التقدير: ناجح")
else:
    print("حظاً أوفر في المرة القادمة")`
    },
    {
        id: 15,
        title: "الدرس 15: شرح المُعامِلات المنطقية في بايثون | and .. or",
        description: "كيفية ربط أكثر من شرط في جملة واحدة باستخدام المعاملات المنطقية and (تحقق كل الشروط) و or (تحقق شرط واحد على الأقل).",
        videoId: "UoxH4-0pT14",
        thumbnail: "https://img.youtube.com/vi/UoxH4-0pT14/hqdefault.jpg",
        filename: "lesson_15_logical_operators.py",
        infographic: "infographics/15.png",
        code: `# Logical Operators (and / or) : المعاملات المنطقية

age = 20
has_id = True

if age >= 18 and has_id:
    print("يسمح لك بالدخول")
else:
    print("عفواً، لا يمكنك الدخول")`
    },
    {
        id: 16,
        title: "الدرس 16: المُعامِلات المنطقية or .. and في بايثون (الجزء الثاني)",
        description: "تطبيقات وأمثلة عملية متقدمة على دمج الشروط باستخدام and و or لبناء منطق برمجي قوي ودقيق.",
        videoId: "vtD2NBwNDRI",
        thumbnail: "https://img.youtube.com/vi/vtD2NBwNDRI/hqdefault.jpg",
        filename: "lesson_16_logical_part2.py",
        infographic: "infographics/16.png",
        code: `# Login Check : التحقق من بيانات تسجيل الدخول

username = input("اسم المستخدم: ")
password = input("كلمة المرور: ")

if (username == "admin" or username == "owner") and password == "1234":
    print("تم تسجيل الدخول بنجاح!")
else:
    print("بيانات الدخول غير صحيحة")`
    },
    {
        id: 17,
        title: "الدرس 17: كيفية التحقق من وجود بيانات مُخزَّنة في الذاكرة؟",
        description: "فهم القيم المنطقية للبيانات الفارغة والممتلئة (Truthy & Falsy values) وكيفية التحقق من أن المستخدم أدخل بيانات فعلية.",
        videoId: "yW4Wt5bZobo",
        thumbnail: "https://img.youtube.com/vi/yW4Wt5bZobo/hqdefault.jpg",
        filename: "lesson_17_truthy_falsy.py",
        infographic: "infographics/17.png",
        code: `# bool() : التحقق من وجود بيانات في المتغير

name = input("أدخل اسمك: ")

if bool(name):
    print("مرحباً بك يا", name)
else:
    print("لم تقم بإدخال أي اسم!")`
    },
    {
        id: 18,
        title: "الدرس 18: الفهرسة في لغة بايثون | Indexing and Slicing",
        description: "الوصول إلى الأحرف والعناصر الفردية عن طريق رقم الفهرس (Index) واقتطاع أجزاء من النصوص باستخدام (Slicing).",
        videoId: "EdytFzRKZXU",
        thumbnail: "https://img.youtube.com/vi/EdytFzRKZXU/hqdefault.jpg",
        filename: "lesson_18_indexing_slicing.py",
        infographic: "infographics/18.png",
        code: `# Indexing & Slicing : الفهرسة والاقتطاع في النصوص
# Index 0 : العد في بايثون يبدأ دائماً من الصفر

word = "Python"

print(word[0])    # First char : الحرف الأول
print(word[-1])   # Last char : الحرف الأخير
print(word[0:3])  # Slice : اقتطاع أول ثلاثة أحرف
print(word[2:])   # Slice to end : من الفهرس الثاني للنهاية`
    },
    {
        id: 19,
        title: "الدرس 19: مُعامِل العضوية في بايثون | Membership Operator",
        description: "استخدام معامل العضوية (in و not in) للبحث والتحقق من وجود نص أو عنصر داخل سلسلة نصية أو قائمة.",
        videoId: "imqNpvR8Hpw",
        thumbnail: "https://img.youtube.com/vi/imqNpvR8Hpw/hqdefault.jpg",
        filename: "lesson_19_membership.py",
        infographic: "infographics/19.png",
        code: `# Membership (in / not in) : معامل العضوية

email = input("أدخل بريدك الإلكتروني: ")

if "@" in email and "." in email:
    print("بريد إلكتروني صحيح")
else:
    print("صيغة البريد غير صحيحة")`
    },
    {
        id: 20,
        title: "الدرس 20: تنسيق النصوص في لغة بايثون | f-string والـ Escape Characters",
        description: "الطريقة الحديثة والاحترافية لدمج المتغيرات داخل النصوص باستخدام f-string، مع شرح رموز الهروب مثل \\n و \\t.",
        videoId: "NhhITKWKByA",
        thumbnail: "https://img.youtube.com/vi/NhhITKWKByA/hqdefault.jpg",
        filename: "lesson_20_fstring.py",
        infographic: "infographics/20.png",
        code: `# f-string & Escape Characters : تنسيق النصوص

name = "عمر"
age = 22

print(f"الاسم: {name}\\nالعمر: {age} سنة")
print("العمود الأول\\tالعمود الثاني")`
    },
    {
        id: 21,
        title: "الدرس 21: تنسيق مخرجات الكود والأرقام العشرية باستخدام الـ f-string (الجزء 2)",
        description: "مهارات متقدمة في تنسيق الأرقام العشرية وتحديد عدد الخانات بعد الفاصلة وفواصل الآلاف باستخدام f-string.",
        videoId: "nzb7RjdQ5GI",
        thumbnail: "https://img.youtube.com/vi/nzb7RjdQ5GI/hqdefault.jpg",
        filename: "lesson_21_fstring_numbers.py",
        infographic: "infographics/21.png",
        code: `# Formatting Numbers (f-string) : تنسيق الأرقام العشرية

price = 1250.56789

# .2f : تقريب لخانتين عشريتين فقط
print(f"السعر بعد التقريب: {price:.2f}")

# Comma separator : إضافة فاصلة الآلاف
balance = 1000000
print(f"الرصيد: {balance:,} جنيه")`
    },
    {
        id: 22,
        title: "الدرس 22: هياكل البيانات في لغة بايثون | القوائم (Lists)",
        description: "مدخل إلى هياكل البيانات وشرح القوائم (Lists) لتخزين مجموعة من العناصر في متغير واحد والوصول إليها بالفهرس.",
        videoId: "sRptdlu4XSo",
        thumbnail: "https://img.youtube.com/vi/sRptdlu4XSo/hqdefault.jpg",
        filename: "lesson_22_lists.py",
        infographic: "infographics/22.png",
        code: `# Lists : القوائم في بايثون

students = ["أحمد", "سارة", "محمد", "نور"]

print(students)
print("الطالب الأول:", students[0])
print("عدد الطلاب:", len(students))`
    },
    {
        id: 23,
        title: "الدرس 23: قوائم البيانات Lists (الجزء الثاني) | التعديل، الدمج، والحذف",
        description: "العمليات الأساسية على القوائم: تعديل العناصر، الإضافة بـ append و insert، والحذف بـ remove و pop.",
        videoId: "MbMnAWRD_c4",
        thumbnail: "https://img.youtube.com/vi/MbMnAWRD_c4/hqdefault.jpg",
        filename: "lesson_23_lists_methods.py",
        infographic: "infographics/23.png",
        code: `# List Methods : التعديل والإضافة والحذف في القوائم

fruits = ["تفاح", "موز", "برتقال"]

# Update : تعديل عنصر
fruits[1] = "مانجو"

# append() : إضافة عنصر في النهاية
fruits.append("عنب")

# remove() : حذف عنصر
fruits.remove("برتقال")

print(fruits)`
    },
    {
        id: 24,
        title: "الدرس 24: الحلقة التكرارية في بايثون | for loop",
        description: "شرح مفهوم التكرار في البرمجة وكيفية استخدام حلقة for loop للمرور على عناصر القائمة أو النص وتنفيذ الأوامر.",
        videoId: "iSNRvdHiX0s",
        thumbnail: "https://img.youtube.com/vi/iSNRvdHiX0s/hqdefault.jpg",
        filename: "lesson_24_for_loop.py",
        infographic: "infographics/24.png",
        code: `# for loop : الحلقة التكرارية

languages = ["Python", "JavaScript", "C++", "Java"]

for lang in languages:
    print(f"أنا أتعلم لغة: {lang}")`
    },
    {
        id: 25,
        title: "الدرس 25: الحلقة التكرارية في بايثون (الجزء الثاني) | for loop",
        description: "تطبيقات عملية وتمارين إضافية على استخدام الحلقات التكرارية for loop مع الشروط والقوائم.",
        videoId: "ZhHeZ3J5hsk",
        thumbnail: "https://img.youtube.com/vi/ZhHeZ3J5hsk/hqdefault.jpg",
        filename: "lesson_25_for_loop_part2.py",
        infographic: "infographics/25.png",
        code: `# for loop + if : استخدام الشروط داخل حلقة التكرار

numbers = [10, 25, 30, 45, 60]

for num in numbers:
    if num >= 30:
        print(f"الرقم {num} أكبر من أو يساوي 30")`
    },
    {
        id: 26,
        title: "الدرس 26: طريقة تحديث المتغيرات وإنشاء عداد بالـ for loop في بايثون",
        description: "كيفية إنشاء متغير عداد (Counter) أو جامع تراكمي وتحديث قيمته في كل دورة داخل حلقة for.",
        videoId: "F-UgPWvXl88",
        thumbnail: "https://img.youtube.com/vi/F-UgPWvXl88/hqdefault.jpg",
        filename: "lesson_26_loop_counter.py",
        infographic: "infographics/26.png",
        code: `# Counter : إنشاء عداد وحساب مجموع عناصر القائمة

prices = [100, 250, 150, 300]
total = 0

for price in prices:
    total += price

print("إجمالي المشتريات:", total)`
    },
    {
        id: 27,
        title: "الدرس 27: دالة Range مقابل Enumerate | تعديل عناصر القائمة",
        description: "الفرق بين دالة range() لتوليد نطاق أرقام ودالة enumerate() للحصول على الفهرس والعنصر معاً لتعديل القائمة.",
        videoId: "1u8GJe6XonI",
        thumbnail: "https://img.youtube.com/vi/1u8GJe6XonI/hqdefault.jpg",
        filename: "lesson_27_range_enumerate.py",
        infographic: "infographics/27.png",
        code: `# range() & enumerate() : توليد النطاقات والفهرسة التلقائية

for i in range(1, 6):
    print("الرقم:", i)

names = ["أحمد", "خالد", "منى"]
for index, name in enumerate(names):
    print(f"الفهرس {index}: {name}")`
    },
    {
        id: 28,
        title: "الدرس 28: التحكم في تنفيذ الكود | break & continue",
        description: "كيفية إيقاف الحلقة التكرارية بالكامل باستخدام break أو تخطي الدورة الحالية فقط باستخدام continue.",
        videoId: "lwx35jEhYB8",
        thumbnail: "https://img.youtube.com/vi/lwx35jEhYB8/hqdefault.jpg",
        filename: "lesson_28_break_continue.py",
        infographic: "infographics/28.png",
        code: `# break & continue : التحكم في الحلقات التكرارية

for num in range(1, 10):
    if num == 3:
        continue  # continue : تخطي الدورة الحالية
    if num == 7:
        break     # break : إيقاف الحلقة تماماً
    print(num)`
    },
    {
        id: 29,
        title: "الدرس 29: شرح الـ while loop في بايثون",
        description: "التعرف على حلقة التكرار الشرطية while loop التي تستمر في العمل طالما أن الشرط صحيح، وكيفية إيقافها.",
        videoId: "FZBzrKLM-HQ",
        thumbnail: "https://img.youtube.com/vi/FZBzrKLM-HQ/hqdefault.jpg",
        filename: "lesson_29_while_loop.py",
        infographic: "infographics/29.png",
        code: `# while loop : حلقة التكرار الشرطية

count = 1

while count <= 5:
    print(f"الدورة رقم: {count}")
    count += 1

print("انتهى التكرار!")`
    },
    {
        id: 30,
        title: "الدرس 30: شرح الـ List Comprehension في بايثون",
        description: "اختصار إنشاء القوائم وتطبيق الحلقات والشروط في سطر برمجي واحد أنيق وسريع باستخدام List Comprehension.",
        videoId: "zb0klVQ7EOU",
        thumbnail: "https://img.youtube.com/vi/zb0klVQ7EOU/hqdefault.jpg",
        filename: "lesson_30_list_comprehension.py",
        infographic: "infographics/30.png",
        code: `# List Comprehension : اختصار إنشاء القوائم

# Squares : إنشاء قائمة بمربعات الأعداد في سطر واحد
squares = [x ** 2 for x in range(1, 6)]
print(squares)  # [1, 4, 9, 16, 25]

# Even numbers : استخراج الأعداد الزوجية فقط
evens = [n for n in range(10) if n % 2 == 0]
print(evens)`
    },
    {
        id: 31,
        title: "الدرس 31: مُعامِل الهوية في بايثون | Identity Operators",
        description: "فهم معامل الهوية (is و is not) والفرق بين تساوي القيم (==) وتطابق موقع الكائن في الذاكرة (is).",
        videoId: "VsEWCoVG1Ag",
        thumbnail: "https://img.youtube.com/vi/VsEWCoVG1Ag/hqdefault.jpg",
        filename: "lesson_31_identity_operators.py",
        infographic: "infographics/31.png",
        code: `# Identity Operators (is / is not) : معاملات الهوية

list1 = [1, 2, 3]
list2 = [1, 2, 3]
list3 = list1

print(list1 == list2)  # True : تساوي القيم
print(list1 is list2)  # False : كائنان منفصلان في الذاكرة
print(list1 is list3)  # True : نفس الموقع في الذاكرة`
    },
    {
        id: 32,
        title: "الدرس 32: تعلم القاموس في بايثون | Dictionary in Python",
        description: "شرح هياكل بيانات القواميس (Dictionaries) لتخزين البيانات على هيئة مفتاح وقيمة (Key-Value Pairs) والوصول السريع إليها.",
        videoId: "3mwSkia8ab4",
        thumbnail: "https://img.youtube.com/vi/3mwSkia8ab4/hqdefault.jpg",
        filename: "lesson_32_dictionary.py",
        infographic: "infographics/32.png",
        code: `# Dictionary : القاموس في بايثون

student = {
    "name": "أحمد",
    "age": 21,
    "track": "Python"
}

print("اسم الطالب:", student["name"])
print("المسار:", student.get("track"))

# Add key : إضافة مفتاح جديد
student["grade"] = "امتياز"
print(student)`
    }
];

// Fallback images in case the sample thumbnails don't load
function handleImageError(img) {
    img.onerror = null; // prevents loops
    img.src = 'https://images.unsplash.com/photo-1526379095098-d400fd0bfce8?auto=format&fit=crop&w=800&q=80';
}

// Elements
const body = document.body;
const themeToggleBtn = document.getElementById('theme-toggle');
const searchInput = document.getElementById('search-input');
const lessonsContainer = document.getElementById('lessons-container');
const showMoreWrapper = document.getElementById('show-more-wrapper');
const showMoreBtn = document.getElementById('show-more-btn');

let showAllLessons = false;
const INITIAL_VISIBLE_COUNT = 3;

// Modal Elements
const modal = document.getElementById('lesson-modal');
const closeModal = document.querySelector('.close-modal');
const modalBackBtn = document.getElementById('modal-back-btn');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalIframe = document.getElementById('modal-iframe');
const modalFilename = document.getElementById('modal-filename');
const modalPre = document.getElementById('modal-pre');
const modalCode = document.getElementById('modal-code');
const copyBtn = document.getElementById('copy-code-btn');
const downloadBtn = document.getElementById('download-code-btn');
const downloadInfographicBtn = document.getElementById('download-infographic-btn');

// Admin Elements
const adminLockBtn = document.getElementById('admin-lock-btn');
const adminSettingsModal = document.getElementById('admin-settings-modal');
const closeAdminModalBtn = document.getElementById('close-admin-modal');
const adminModeCheckbox = document.getElementById('admin-mode-checkbox');
const geminiKeyInput = document.getElementById('gemini-key-input');
const githubTokenInput = document.getElementById('github-token-input');
const saveAdminSettingsBtn = document.getElementById('save-admin-settings-btn');
const adminEditCodeBtn = document.getElementById('admin-edit-code-btn');
const adminFormatCodeBtn = document.getElementById('admin-format-code-btn');
const adminSaveCodeBtn = document.getElementById('admin-save-code-btn');
const adminCodeTextarea = document.getElementById('admin-code-textarea');
const adminCopyPromptBtn = document.getElementById('admin-copy-prompt-btn');
const adminUploadInfographicBtn = document.getElementById('admin-upload-infographic-btn');
const adminInfographicFileInput = document.getElementById('admin-infographic-file-input');

const GITHUB_REPO = 'MahmoudFawzy209/cipher-python';
let codeOverrides = {};

// Load overrides from localStorage and lessons_overrides.json
async function loadLessonOverrides() {
    try {
        const localSaved = localStorage.getItem('cipher_code_overrides');
        if (localSaved) {
            codeOverrides = JSON.parse(localSaved);
        }
    } catch (e) {
        codeOverrides = {};
    }

    try {
        const res = await fetch('lessons_overrides.json?t=' + Date.now());
        if (res.ok) {
            const remoteOverrides = await res.json();
            Object.keys(remoteOverrides).forEach(id => {
                const localItem = codeOverrides[id];
                const remoteItem = remoteOverrides[id];
                if (!localItem || !localItem.updatedAt || (remoteItem.updatedAt && remoteItem.updatedAt >= localItem.updatedAt)) {
                    codeOverrides[id] = remoteItem;
                }
            });
            localStorage.setItem('cipher_code_overrides', JSON.stringify(codeOverrides));
        }
    } catch (e) {
        // Ignore fetch errors when offline
    }

    lessons.forEach(lesson => {
        if (codeOverrides[lesson.id] && codeOverrides[lesson.id].code) {
            lesson.code = codeOverrides[lesson.id].code;
        }
    });
}

// Theme Toggle
themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    const icon = themeToggleBtn.querySelector('i');

    // Save preference to localStorage
    const isDark = body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');

    // Switch icon
    if (isDark) {
        icon.className = 'fa-solid fa-sun';
    } else {
        icon.className = 'fa-solid fa-moon';
    }
});

// Load saved theme & admin state
document.addEventListener('DOMContentLoaded', async () => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    const icon = themeToggleBtn.querySelector('i');
    if (savedTheme === 'light') {
        body.classList.remove('dark-theme');
        icon.className = 'fa-solid fa-moon';
    } else {
        body.classList.add('dark-theme');
        icon.className = 'fa-solid fa-sun';
    }

    const isAdmin = localStorage.getItem('cipher_admin_mode') === 'true';
    if (isAdmin) {
        body.classList.add('admin-mode');
    }

    // Apply any cached local overrides immediately and render lessons in 0ms without waiting for network
    try {
        const localSaved = localStorage.getItem('cipher_code_overrides');
        if (localSaved) {
            codeOverrides = JSON.parse(localSaved);
            lessons.forEach(lesson => {
                if (codeOverrides[lesson.id] && codeOverrides[lesson.id].code) {
                    lesson.code = codeOverrides[lesson.id].code;
                }
            });
        }
    } catch (e) {}

    renderLessons(lessons); // Instant render (0ms)

    // Load remote overrides & local config asynchronously in background
    loadLessonOverrides();

    if (!localStorage.getItem('cipher_gemini_key')) {
        fetch('/api/local-config')
            .then(r => r.ok ? r.json() : null)
            .then(cfg => {
                if (cfg && cfg.geminiKey) {
                    localStorage.setItem('cipher_gemini_key', cfg.geminiKey);
                }
            })
            .catch(() => {});
    }
});

// Render Lessons function
function renderLessons(lessonsToRender, isSearching = false) {
    lessonsContainer.innerHTML = ''; // Clear container

    if (lessonsToRender.length === 0) {
        lessonsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">لا توجد نتائج مطابقة للبحث.</p>';
        if (showMoreWrapper) showMoreWrapper.classList.add('hidden');
        return;
    }

    const visibleLessons = (!showAllLessons && !isSearching)
        ? lessonsToRender.slice(0, INITIAL_VISIBLE_COUNT)
        : lessonsToRender;

    visibleLessons.forEach(lesson => {
        const card = document.createElement('div');
        card.className = 'lesson-card';
        card.innerHTML = `
            <div class="lesson-thumb">
                <img src="${lesson.thumbnail}" alt="${lesson.title}" loading="lazy" onerror="handleImageError(this)">
                <div class="play-icon"><i class="fa-solid fa-play"></i></div>
            </div>
            <div class="lesson-info">
                <h3>${lesson.title}</h3>
                <p>${lesson.description.substring(0, 85)}...</p>
            </div>
        `;

        // Predictive Pre-warming: prepare YouTube connection & poster 200-400ms before user clicks!
        const prewarmThisLesson = () => {
            if (modalIframe && modalIframe.parentElement) {
                modalIframe.parentElement.style.backgroundImage = `url(${lesson.thumbnail})`;
                modalIframe.parentElement.style.backgroundSize = 'cover';
                modalIframe.parentElement.style.backgroundPosition = 'center';
            }
            // Pre-connect to this specific video embed
            const link = document.createElement('link');
            link.rel = 'preconnect';
            link.href = `https://www.youtube.com/embed/${lesson.videoId}`;
            document.head.appendChild(link);
        };

        card.addEventListener('pointerenter', prewarmThisLesson, { once: true });
        card.addEventListener('touchstart', prewarmThisLesson, { once: true, passive: true });

        // Add click event to open modal
        card.addEventListener('click', () => openModal(lesson));

        lessonsContainer.appendChild(card);
    });

    if (showMoreWrapper) {
        if (!showAllLessons && !isSearching && lessonsToRender.length > INITIAL_VISIBLE_COUNT) {
            showMoreWrapper.classList.remove('hidden');
        } else {
            showMoreWrapper.classList.add('hidden');
        }
    }
}

if (showMoreBtn) {
    showMoreBtn.addEventListener('click', () => {
        showAllLessons = true;
        renderLessons(lessons);
    });
}

// Search functionality
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.trim().toLowerCase();
    if (term === '') {
        renderLessons(lessons, false);
        return;
    }
    const filtered = lessons.filter(lesson =>
        lesson.title.toLowerCase().includes(term) ||
        lesson.description.toLowerCase().includes(term)
    );
    renderLessons(filtered, true);
});

// Open Modal Data Population
let currentLessonCode = '';
let currentLessonFilename = '';
let currentLessonInfographic = '';
let currentLessonId = 1;

function resetEditorMode() {
    if (modalPre && adminCodeTextarea && adminEditCodeBtn && adminSaveCodeBtn) {
        modalPre.classList.remove('hidden');
        adminCodeTextarea.classList.add('hidden');
        adminEditCodeBtn.classList.remove('hidden');
        adminSaveCodeBtn.classList.add('hidden');
    }
}

function highlightAndFixComments(codeElement) {
    if (!codeElement) return;
    if (window.Prism) {
        Prism.highlightElement(codeElement);
    }
    // Fix bidirectional rendering inside comments so Arabic sentences with English words (e.g. (String), 'name')
    // and English-first term pairs (e.g. # Strings : النصوص) both display in their natural reading order
    const commentNodes = codeElement.querySelectorAll('.token.comment');
    commentNodes.forEach(node => {
        const text = node.textContent || '';
        const match = text.match(/^(\s*#[_\-\s←→]*)(.*)$/s);
        if (!match) return;
        const prefix = match[1];
        const body = match[2];
        if (!body) return;

        // Find the first strong directional letter (Arabic vs Latin)
        const firstStrongMatch = body.match(/[\u0600-\u06FFa-zA-Z]/);
        const isArabicFirst = firstStrongMatch && /[\u0600-\u06FF]/.test(firstStrongMatch[0]);

        node.textContent = '';
        const prefixSpan = document.createTextNode(prefix);
        const bodySpan = document.createElement('span');
        bodySpan.setAttribute('dir', isArabicFirst ? 'rtl' : 'ltr');
        bodySpan.style.unicodeBidi = 'isolate';
        bodySpan.textContent = body;

        node.appendChild(prefixSpan);
        node.appendChild(bodySpan);
    });
}

function openModal(lesson) {
    modalTitle.textContent = lesson.title;
    modalDesc.textContent = lesson.description;

    // Instant Visual Poster: show crisp lesson thumbnail instantly behind iframe
    if (modalIframe && modalIframe.parentElement) {
        modalIframe.parentElement.style.backgroundImage = `url(${lesson.thumbnail})`;
        modalIframe.parentElement.style.backgroundSize = 'cover';
        modalIframe.parentElement.style.backgroundPosition = 'center';
    }

    // لا يتم التشغيل التلقائي إطلاقاً إلا بضغط الزائر لضمان احتساب يوتيوب للمشاهدة الحقيقية
    modalIframe.src = `https://www.youtube.com/embed/${lesson.videoId}?autoplay=0&enablejsapi=1&rel=0`;
    modalFilename.textContent = lesson.filename;

    currentLessonCode = lesson.code;
    currentLessonFilename = lesson.filename;
    currentLessonInfographic = lesson.infographic || `infographics/${lesson.id}.png`;
    currentLessonId = lesson.id;

    resetEditorMode();
    modalCode.textContent = currentLessonCode;
    if (adminCodeTextarea) {
        adminCodeTextarea.value = currentLessonCode;
    }
    // Trigger PrismJS syntax highlighting and Bidi comment fix
    highlightAndFixComments(modalCode);

    // Deep linking & Dynamic Canonical URLs for SEO and shareability
    try {
        history.pushState(null, '', `#lesson-${lesson.id}`);
        document.title = `${lesson.title} | قناة شيفرة لتعلم بايثون`;
    } catch (e) {}

    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent background scroll

    // Campaign Conversion Event Tracking
    if (typeof window.trackCampaignEvent === 'function') {
        window.trackCampaignEvent('view_lesson', {
            lesson_id: lesson.id,
            lesson_title: lesson.title,
            video_id: lesson.videoId
        });
    }
}

// Close Modal
function closeLessonModal() {
    resetEditorMode();
    if (codeTerminal) codeTerminal.classList.add('hidden');
    if (terminalOutput) terminalOutput.innerHTML = '';
    modal.classList.remove('show');
    modalIframe.src = ''; // Stop video when closed
    if (modalIframe && modalIframe.parentElement) {
        modalIframe.parentElement.style.backgroundImage = 'none';
    }
    document.body.style.overflow = 'auto'; // Restore background scroll

    try {
        history.pushState(null, '', window.location.pathname + window.location.search);
        document.title = 'شيفرة | تعلم بايثون باحترافية من الصفر إلى الاحتراف';
    } catch (e) {}
}

// Check URL Hash on load or change (e.g. #lesson-3)
function checkUrlHashForLesson() {
    const hash = window.location.hash;
    const match = hash.match(/^#lesson-(\d+)$/);
    if (match) {
        const lessonId = parseInt(match[1], 10);
        const targetLesson = lessons.find(l => l.id === lessonId);
        if (targetLesson) {
            openModal(targetLesson);
        }
    }
}
window.addEventListener('hashchange', checkUrlHashForLesson);
checkUrlHashForLesson();

closeModal.addEventListener('click', closeLessonModal);
if (modalBackBtn) {
    modalBackBtn.addEventListener('click', closeLessonModal);
}

// Keep modal open even when clicking outside the modal box
// (Exit is ONLY allowed by clicking the Back button or the X close icon)
// modal.addEventListener('click', ...) was removed by request

// Copy Code
copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(currentLessonCode).then(() => {
        const icon = copyBtn.querySelector('i');
        icon.className = 'fa-solid fa-check';
        copyBtn.style.color = '#10b981'; // Green color for success

        setTimeout(() => {
            icon.className = 'fa-regular fa-copy';
            copyBtn.style.color = ''; // Reset color
        }, 2000);
    });
});

// Download Code File
downloadBtn.addEventListener('click', () => {
    const blob = new Blob([currentLessonCode], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentLessonFilename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

// Helper: Push file to GitHub repository via GitHub REST API
async function pushFileToGitHub(filePath, base64Content, commitMessage) {
    const token = (localStorage.getItem('cipher_github_token') || '').trim();
    if (!token) return false;

    const apiUrl = `https://api.github.com/repos/${GITHUB_REPO}/contents/${filePath}`;
    const headers = {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/vnd.github+json',
        'Content-Type': 'application/json'
    };

    let sha = null;
    try {
        const getRes = await fetch(apiUrl, { headers });
        if (getRes.ok) {
            const existing = await getRes.json();
            sha = existing.sha;
        }
    } catch (e) {
        // File might not exist yet
    }

    const bodyData = {
        message: commitMessage,
        content: base64Content
    };
    if (sha) bodyData.sha = sha;

    const putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers,
        body: JSON.stringify(bodyData)
    });

    return putRes.ok;
}

// Helper: Encode UTF-8 string to Base64
function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    bytes.forEach(b => binary += String.fromCharCode(b));
    return btoa(binary);
}

// Admin Settings Modal Handlers
if (adminLockBtn && adminSettingsModal) {
    adminLockBtn.addEventListener('click', () => {
        adminModeCheckbox.checked = body.classList.contains('admin-mode');
        if (geminiKeyInput) {
            geminiKeyInput.value = localStorage.getItem('cipher_gemini_key') || '';
        }
        githubTokenInput.value = localStorage.getItem('cipher_github_token') || '';
        adminSettingsModal.classList.add('show');
    });

    closeAdminModalBtn.addEventListener('click', () => {
        adminSettingsModal.classList.remove('show');
    });

    // Keep admin modal open when clicking outside - close ONLY via X icon
    // adminSettingsModal click-outside removed

    saveAdminSettingsBtn.addEventListener('click', () => {
        const enabled = adminModeCheckbox.checked;
        localStorage.setItem('cipher_admin_mode', enabled ? 'true' : 'false');
        if (geminiKeyInput) {
            localStorage.setItem('cipher_gemini_key', geminiKeyInput.value.trim());
        }
        localStorage.setItem('cipher_github_token', githubTokenInput.value.trim());

        if (enabled) {
            body.classList.add('admin-mode');
        } else {
            body.classList.remove('admin-mode');
            resetEditorMode();
        }
        adminSettingsModal.classList.remove('show');
    });
}

// Smart local fallback formatter for bilingual comments (English on left, Arabic on right)
function smartLocalFormatPython(rawCode, lessonTitle) {
    const lines = rawCode.replace(/\r\n/g, '\n').split('\n');
    const formatted = [];
    for (let line of lines) {
        const trimmed = line.trim();
        if (trimmed.startsWith('#')) {
            const commentBody = trimmed.slice(1).trim();
            // If comment has a colon separating Arabic on the left and English on the right, swap so English is on left and Arabic on right
            if (commentBody.includes(':')) {
                const parts = commentBody.split(':');
                const left = parts[0].trim();
                const right = parts.slice(1).join(':').trim();
                const hasArabicLeft = /[\u0600-\u06FF]/.test(left);
                const hasEnglishRight = /[A-Za-z]/.test(right) && !/[\u0600-\u06FF]/.test(right);
                if (hasArabicLeft && hasEnglishRight) {
                    const indent = line.match(/^\s*/)[0];
                    formatted.push(`${indent}# ${right} : ${left}`);
                    continue;
                }
            }
        }
        formatted.push(line);
    }
    return formatted.join('\n').trim();
}

// Admin Format Code with Gemini AI Button
if (adminFormatCodeBtn && adminCodeTextarea) {
    adminFormatCodeBtn.addEventListener('click', async () => {
        // Switch into edit mode automatically so user can review before clicking Save
        if (adminCodeTextarea.classList.contains('hidden')) {
            adminCodeTextarea.value = currentLessonCode;
            modalPre.classList.add('hidden');
            adminCodeTextarea.classList.remove('hidden');
            adminEditCodeBtn.classList.add('hidden');
            adminSaveCodeBtn.classList.remove('hidden');
        }

        const rawCode = adminCodeTextarea.value.trim();
        if (!rawCode) return;

        let apiKey = (localStorage.getItem('cipher_gemini_key') || '').trim();
        if (!apiKey) {
            const entered = prompt('لتنسيق الكود عبر Gemini مجاناً، الصق مفتاح Gemini API Key من Google AI Studio (أو اضغط إلغاء للتنسيق المحلي السريع):');
            if (entered && entered.trim()) {
                apiKey = entered.trim();
                localStorage.setItem('cipher_gemini_key', apiKey);
                if (geminiKeyInput) geminiKeyInput.value = apiKey;
            }
        }

        const origHtml = adminFormatCodeBtn.innerHTML;
        adminFormatCodeBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري تنسيق الكود...';

        const lessonObj = lessons.find(l => l.id === currentLessonId);
        const title = lessonObj ? lessonObj.title : modalTitle.textContent;

        if (apiKey) {
            try {
                const systemPrompt = `أنت خبير في تنسيق أكواد لغة بايثون (Python) التعليمية لقناة "شيفرة".
المطلوب: إعادة تنظيم وتنسيق الكود التالي ليصبح كوداً بصرياً بسيطاً، نظيفاً، ومنظماً بدون أي حشو بصري أو تكرار، مع الالتزام الصارم بهذه القواعد:

1. ممنوع تماماً كتابة كلمات أو عناوين حشو إنجليزية زائدة مثل:
   "Episode", "Concept", "Definition", "Example", "Literal String", "Variable Assignment", "Print Repetition" أو ما يشبهها.

2. عند تقديم مصطلح برمجي أساسي، اكتب المصطلح نفسه مباشرة ثم معناه بالعربية، مثل:
   # Strings : النصوص
   # Variable : المتغير
   (ولا تكتب أبداً "# Concept : النصوص (Strings)").

3. عند كتابة تعريف لمفهوم، اكتب التعريف بالعربية مباشرة بدون كلمة Definition، مثل:
   # سلسلة من الحروف أو الرموز تُستخدم لتمثيل النصوص

4. عند شرح سطر كود أو متغير، اكتب الشرح المختصر بالعربية مباشرة بدون مقدمات إنجليزية زائدة، مثل:
   # إضافة قيمة نصية (String) للمتغير 'name'
   # تكرار طباعة قيمة المتغير 'user' عدة مرات
   (ولا تكتب "# Variable Assignment : ..." ولا "# Print Repetition : ...").

5. عند الإشارة لمثال أو توضيح مباشر، استخدم هاش متبوعاً بسهم يشير لليسار باتجاه بداية النص العربي (# →) مباشرة بدون كلمة Example، مثل:
   # → طباعة نص مباشر

6. لا تكرر التعليقات ولا تزدحم الصفحة بالحشو البصري؛ اجعل الفواصل والتعليقات مختصرة ومفيدة فقط.
7. أعد الكود البرمجي فقط بدون أي نص خارجه وبدون علامات \`\`\`python.`;

                const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{
                            parts: [{ text: `${systemPrompt}\n\nعنوان الحلقة: ${title}\n\nالكود المراد تنسيقه:\n${rawCode}` }]
                        }]
                    })
                });

                if (res.ok) {
                    const data = await res.json();
                    let formattedCode = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
                    formattedCode = formattedCode.replace(/^```python\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/, '').trim();
                    if (formattedCode) {
                        adminCodeTextarea.value = formattedCode;
                        adminFormatCodeBtn.innerHTML = '<i class="fa-solid fa-check"></i> تم التنسيق بـ Gemini! راجعه واضغط حفظ';
                        setTimeout(() => { adminFormatCodeBtn.innerHTML = origHtml; }, 2800);
                        return;
                    }
                } else {
                    alert('تأكد من صحة مفتاح Gemini API في إعدادات الأدمن (أيقونة القفل في الأسفل). سيتم تطبيق التنسيق المحلي السريع الآن.');
                }
            } catch (err) {
                // Fallback to smart local formatter
            }
        }

        // Fallback local formatting
        adminCodeTextarea.value = smartLocalFormatPython(rawCode, title);
        adminFormatCodeBtn.innerHTML = '<i class="fa-solid fa-check"></i> تم التنسيق! راجعه واضغط حفظ';
        setTimeout(() => { adminFormatCodeBtn.innerHTML = origHtml; }, 2500);
    });
}

// Admin Inline Code Edit & Save
if (adminEditCodeBtn && adminSaveCodeBtn && adminCodeTextarea) {
    adminEditCodeBtn.addEventListener('click', () => {
        adminCodeTextarea.value = currentLessonCode;
        modalPre.classList.add('hidden');
        adminCodeTextarea.classList.remove('hidden');
        adminEditCodeBtn.classList.add('hidden');
        adminSaveCodeBtn.classList.remove('hidden');
        adminCodeTextarea.focus();
    });

    adminSaveCodeBtn.addEventListener('click', async () => {
        const newCode = adminCodeTextarea.value;
        currentLessonCode = newCode;

        const lessonObj = lessons.find(l => l.id === currentLessonId);
        if (lessonObj) {
            lessonObj.code = newCode;
        }

        codeOverrides[currentLessonId] = {
            ...(codeOverrides[currentLessonId] || {}),
            code: newCode,
            updatedAt: new Date().toISOString()
        };
        localStorage.setItem('cipher_code_overrides', JSON.stringify(codeOverrides));

        modalCode.textContent = currentLessonCode;
        highlightAndFixComments(modalCode);
        resetEditorMode();

        const origHtml = adminSaveCodeBtn.innerHTML;
        adminEditCodeBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري الحفظ...';

        // Try local server save (if running local helper) & GitHub API push
        let syncedRemote = false;
        try {
            const localRes = await fetch('/api/save-code', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: currentLessonId, code: newCode, overrides: codeOverrides })
            });
            if (localRes.ok) syncedRemote = true;
        } catch (e) {}

        if (!syncedRemote) {
            try {
                const jsonStr = JSON.stringify(codeOverrides, null, 2);
                syncedRemote = await pushFileToGitHub(
                    'lessons_overrides.json',
                    utf8ToBase64(jsonStr),
                    `Update code for lesson ${currentLessonId}`
                );
            } catch (e) {}
        }

        adminEditCodeBtn.innerHTML = '<i class="fa-solid fa-check"></i> تم حفظ الكود!';
        setTimeout(() => {
            adminEditCodeBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> تعديل الكود';
            adminSaveCodeBtn.innerHTML = origHtml;
        }, 2200);
    });
}

// Admin Copy Ready-Made Infographic Prompt for ChatGPT
if (adminCopyPromptBtn) {
    adminCopyPromptBtn.addEventListener('click', () => {
        const lessonObj = lessons.find(l => l.id === currentLessonId);
        const title = lessonObj ? lessonObj.title : modalTitle.textContent;
        const description = lessonObj ? lessonObj.description : modalDesc.textContent;
        const codeText = (!adminCodeTextarea.classList.contains('hidden'))
            ? adminCodeTextarea.value
            : currentLessonCode;

        const promptText = `تصرّف كأنك خبير في تبسيط علوم البرمجة وتصميم الإنفوجراف التعليمي الاحترافي.

سأعطيك سكربت حلقة تعليمية في لغة Python، ومهمتك تحويل محتواها إلى إنفوجراف تعليمي متكامل باللغة العربية، يحاكي شكل صفحات الكشكول التعليمي المكتوب بخط اليد، كما في الصور المرجعية المرفقة.

**أولاً: الأسلوب البصري والتصميم**
- اجعل التصميم يبدو كصفحة حقيقية من كشكول مدرسي ذي أوراق مسطرة، مع ظهور حواف الورقة وحلقة التجليد الجانبية بشكل طبيعي.
- استخدم خطاً عربياً يدوياً واضحاً وجميلاً، مع الحفاظ على سهولة القراءة.
- استخدم الأزرق للشرح الأساسي، والأصفر لإبراز العناوين والمفاهيم المهمة، والأخضر والأحمر والألوان الأخرى للتنبيهات والملاحظات.
- قسّم الصفحة إلى أقسام تعليمية منظمة باستخدام إطارات ومربعات وعناوين ملونة.
- أضف رسومات توضيحية ومخططات وأسهم تربط بين المفاهيم، وجداول مقارنة عند الحاجة.
- اجعل الأكواد البرمجية داخل مربعات مستقلة بخلفية داكنة، مع تلوين Syntax Highlighting.
- اجعل النتيجة تبدو وكأنها مكتوبة ومرسومة يدوياً بواسطة مدرس محترف، وليست تصميماً رقمياً تقليدياً.

**ثانياً: المحتوى التعليمي**
حلّل سكربت الحلقة واستخرج منه:
1. عنواناً رئيسياً جذاباً يعبر عن موضوع الحلقة.
2. تعريفات المفاهيم والمصطلحات الأساسية.
3. شرح الأفكار البرمجية بطريقة مبسطة ومتدرجة.
4. أهم الأكواد والأمثلة العملية الواردة في الحلقة.
5. توضيح وظيفة كل كود والنتيجة المتوقعة منه.
6. المقارنات والفروق بين المفاهيم المتشابهة إن وجدت.
7. مخططات توضيحية لتسلسل التنفيذ أو آلية عمل الكود عند الحاجة.
8. ملاحظات مهمة وأخطاء شائعة ونصائح للمبتدئين.

**ثالثاً: شروط مهمة**
- لا تنسخ السكربت حرفياً، بل أعد تنظيمه وتلخيصه تعليمياً دون الإخلال بالمعلومات.
- لا تضف معلومات برمجية غير صحيحة أو أكواداً لم يتضمنها الشرح إلا إذا كانت ضرورية للتوضيح، مع تمييزها كأمثلة إضافية.
- حافظ على صحة كتابة الأكواد والرموز البرمجية الإنجليزية بدقة تامة.
- اجعل النص العربي سليماً وواضحاً، مع مراعاة اتجاه الكتابة من اليمين إلى اليسار.
- لا تزدحم الصفحة بالتفاصيل؛ اختر أهم المعلومات التي تساعد الطالب على فهم الحلقة وتذكرها.
- استخدم المساحة بذكاء، واجعل هناك تسلسلاً بصرياً واضحاً بين العناوين والشرح والأمثلة.
- لا تكرر المعلومات لمجرد ملء المساحة.

**رابعاً: الإخراج النهائي**
- صفحة إنفوجراف واحدة متكاملة، بالطول الرأسي (Portrait)، وبجودة عالية ودقة مناسبة للتحميل والطباعة.
- اجعلها مشابهة للكشكول التعليمي الموجود في الصور المرجعية من حيث الألوان والتقسيمات والرسومات والأسلوب اليدوي.
- يجب أن تكون النتيجة ملخصاً بصرياً تعليمياً يستطيع الطالب من خلاله مراجعة الحلقة وفهم أهم نقاطها دون الحاجة إلى مشاهدة الفيديو مرة أخرى.

**موضوع الحلقة وسكربت الشرح:**

عنوان الحلقة: ${title}
وصف الحلقة: ${description}

الكود البرمجي المشروح في الحلقة:
\`\`\`python
${codeText}
\`\`\``;

        navigator.clipboard.writeText(promptText).then(() => {
            const orig = adminCopyPromptBtn.innerHTML;
            adminCopyPromptBtn.innerHTML = '<i class="fa-solid fa-check"></i> تم نسخ البرومبت الموحد! الصقه في ChatGPT';
            setTimeout(() => {
                adminCopyPromptBtn.innerHTML = orig;
            }, 2500);
        });
    });
}

// Admin Upload Infographic Image directly from PC
// IndexedDB storage for large files (Infographics) without localStorage 5MB quota limit
function openInfographicsDB() {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open('ShefraInfographicsDB', 1);
        req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains('infographics')) {
                db.createObjectStore('infographics', { keyPath: 'id' });
            }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

async function saveInfographicToDB(lessonId, dataUrl) {
    try {
        const db = await openInfographicsDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction('infographics', 'readwrite');
            const store = tx.objectStore('infographics');
            store.put({ id: String(lessonId), data: dataUrl });
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => reject(tx.error);
        });
    } catch (e) {
        return false;
    }
}

async function getInfographicFromDB(lessonId) {
    try {
        const db = await openInfographicsDB();
        return new Promise((resolve) => {
            const tx = db.transaction('infographics', 'readonly');
            const store = tx.objectStore('infographics');
            const req = store.get(String(lessonId));
            req.onsuccess = () => resolve(req.result ? req.result.data : null);
            req.onerror = () => resolve(null);
        });
    } catch (e) {
        return null;
    }
}

// Upload Infographic
if (adminUploadInfographicBtn && adminInfographicFileInput) {
    adminUploadInfographicBtn.addEventListener('click', () => {
        adminInfographicFileInput.value = '';
        adminInfographicFileInput.click();
    });

    adminInfographicFileInput.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;

        const origText = adminUploadInfographicBtn.innerHTML;
        adminUploadInfographicBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري رفع الصورة...';

        const reader = new FileReader();
        reader.onload = async () => {
            const dataUrl = reader.result;
            const base64Data = dataUrl.split(',')[1];

            // 1. Save in IndexedDB (handles large multi-megabyte images without quota errors)
            await saveInfographicToDB(currentLessonId, dataUrl);

            // Fallback attempt to localStorage if small
            try {
                localStorage.setItem(`cipher_infographic_${currentLessonId}`, dataUrl);
            } catch (err) {}

            let uploadedRemote = false;
            // 2. Try local server if running locally
            try {
                const localRes = await fetch('/api/upload-infographic', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ id: currentLessonId, base64: base64Data })
                });
                if (localRes.ok) uploadedRemote = true;
            } catch (err) {}

            // 3. Try GitHub API if token is configured
            if (!uploadedRemote) {
                try {
                    uploadedRemote = await pushFileToGitHub(
                        `infographics/${currentLessonId}.png`,
                        base64Data,
                        `Upload infographic for lesson ${currentLessonId}`
                    );
                } catch (err) {}
            }

            if (uploadedRemote) {
                adminUploadInfographicBtn.innerHTML = '<i class="fa-solid fa-check"></i> تم حفظ ونشر الإنفوجراف!';
            } else {
                adminUploadInfographicBtn.innerHTML = '<i class="fa-solid fa-check"></i> تم الحفظ في المتصفح!';
            }

            setTimeout(() => {
                adminUploadInfographicBtn.innerHTML = origText;
            }, 2500);
        };
        reader.readAsDataURL(file);
    });
}

// ========================================================
// محرك بايثون الخفيف المدمج (Lite In-Page Python Runner)
// تحميل متأخر في الخلفية دون أي تأثير على سرعة فتح الموقع
// ========================================================
const codeTerminal = document.getElementById('code-terminal');
const terminalOutput = document.getElementById('terminal-output');
const clearTerminalBtn = document.getElementById('clear-terminal-btn');
const closeTerminalBtn = document.getElementById('close-terminal-btn');
const runCodeOnlineBtn = document.getElementById('run-code-online-btn');
const terminalExecTime = document.getElementById('terminal-exec-time');

// ========================================================
// محرك تشغيل بايثون فائق السرعة لموقع شيفرة
// ========================================================
let skulptPromise = null;

function loadSkulptDirect() {
    if (window.Sk && window.Sk.builtinFiles) return Promise.resolve();
    if (skulptPromise) return skulptPromise;

    skulptPromise = new Promise((resolve, reject) => {
        const loadScript = (src) => {
            return new Promise((res, rej) => {
                const s = document.createElement('script');
                s.src = src;
                s.async = false;
                s.onload = res;
                s.onerror = rej;
                document.head.appendChild(s);
            });
        };

        loadScript('https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js')
            .then(() => loadScript('https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js'))
            .then(resolve)
            .catch(reject);
    });
    return skulptPromise;
}

function runWithSkulpt(code, outputElement) {
    return loadSkulptDirect().then(() => {
        outputElement.innerHTML = '';

        const outf = (t) => {
            outputElement.appendChild(document.createTextNode(t));
            outputElement.scrollTop = outputElement.scrollHeight;
        };

        const builtinRead = (x) => {
            if (window.Sk.builtinFiles === undefined || window.Sk.builtinFiles["files"][x] === undefined) {
                throw "ملف غير موجود: '" + x + "'";
            }
            return window.Sk.builtinFiles["files"][x];
        };

        window.Sk.configure({
            output: outf,
            read: builtinRead,
            inputfun: (p) => promptTerminalInput(outputElement, p),
            inputfunTakesPrompt: true
        });

        return window.Sk.misceval.asyncToPromise(() => {
            return window.Sk.importMainWithBody("<stdin>", false, code, true);
        }).then(() => true);
    });
}

// ========================================================
// محلل ومفسّر أخطاء بايثون المختصر بأسلوب VS Code
// ========================================================
function extractPythonLineFromError(err, code) {
    if (!err) return null;
    if (err.traceback && Array.isArray(err.traceback) && err.traceback.length > 0) {
        const ln = err.traceback[0].lineno;
        if (ln) return ln;
    }
    if (err.args && err.args.v && Array.isArray(err.args.v) && err.args.v.length >= 2 && Array.isArray(err.args.v[1])) {
        if (err.args.v[1][1]) return err.args.v[1][1];
    }
    const str = err.toString ? err.toString() : String(err);
    const m = str.match(/on line (\d+)/i) || str.match(/line (\d+)/i);
    if (m) return parseInt(m[1], 10);
    return null;
}

function diagnoseSyntaxLine(lineText) {
    const t = (lineText || '').trim();
    if (!t) return null;
    if (/^(if|elif|else|for|while|def|class|try|except|finally|with)(\s+.*)?$/.test(t) && !t.endsWith(':') && !t.endsWith('\\')) {
        return {
            title: "SyntaxError: expected ':'",
            explanation: "ينقص هذا السطر نقطتان ':' في نهايته."
        };
    }
    if (/^(if|elif|while)\s+[^=!<>]=[^=]/.test(t)) {
        return {
            title: "SyntaxError: invalid syntax ('=' instead of '==')",
            explanation: "استخدم '==' للمقارنة الشرطية بدلاً من '='."
        };
    }
    const unclosed = typeof findUnclosedQuote === 'function' ? findUnclosedQuote(t) : null;
    if (unclosed) {
        return {
            title: "SyntaxError: unterminated string literal",
            explanation: `علامة التنصيص (${unclosed}) مفتوحة ولم تُغلق.`
        };
    }
    return null;
}

function explainPythonError(rawErr, code = '') {
    let errType = '';
    let errMsg = '';
    if (rawErr && typeof rawErr === 'object') {
        errType = rawErr.tp$name || '';
        if (rawErr.args && rawErr.args.v && rawErr.args.v[0] && rawErr.args.v[0].v !== undefined) {
            errMsg = String(rawErr.args.v[0].v);
        } else if (rawErr.message) {
            errMsg = String(rawErr.message);
        }
    }
    const rawStr = (rawErr && rawErr.toString) ? rawErr.toString() : String(rawErr || '');
    if (!errType) {
        const typeMatch = rawStr.match(/^([A-Za-z_]\w*(?:Error|Exception))\s*:/);
        errType = typeMatch ? typeMatch[1] : 'Error';
    }
    if (!errMsg) {
        errMsg = rawStr.replace(/^[A-Za-z_]\w*(?:Error|Exception)\s*:\s*/, '').replace(/\s+on line \d+.*$/i, '').trim();
    }
    const cleanMsg = errMsg.replace(/\s+on line \d+.*$/i, '').trim();
    const line = extractPythonLineFromError(rawErr, code);
    const lines = (code || '').split('\n');
    const lineText = (line && lines[line - 1] !== undefined) ? lines[line - 1] : '';

    // 1. Unhashable type (مثال: إضافة قائمة كمفتاح في القاموس أو عنصر في المجموعة)
    const unhashMatch = cleanMsg.match(/unhashable type:\s*'?([a-zA-Z_]\w*)'?/i) ||
                        cleanMsg.match(/([a-zA-Z_]\w*)\s+objects?\s+are\s+unhashable/i);
    if (unhashMatch || /unhashable/i.test(cleanMsg)) {
        const badType = (unhashMatch && unhashMatch[1]) ? unhashMatch[1] : 'object';
        const typeHints = {
            list: 'القائمة (list) قابلة للتعديل ولا تصلح كمفتاح قاموس أو عنصر في set — استخدم tuple بدلاً منها.',
            dict: 'القاموس (dict) قابل للتعديل ولا يمكن استخدامه كمفتاح في قاموس أو عنصر في set.',
            set: 'المجموعة (set) قابلة للتعديل ولا تصلح كمفتاح أو عنصر في set — استخدم frozenset.'
        };
        return {
            errType: 'TypeError',
            title: `TypeError: ${badType} unhashable type`,
            explanation: typeHints[badType] || `النوع '${badType}' غير قابل للتجزئة (unhashable) ولا يصلح كمفتاح قاموس أو عنصر في set.`,
            line
        };
    }

    // 2. ParseError / SyntaxError / TokenError
    if (errType === 'ParseError' || errType === 'SyntaxError' || errType === 'TokenError') {
        const lineHint = diagnoseSyntaxLine(lineText);
        if (lineHint) {
            return { errType: 'SyntaxError', title: lineHint.title, explanation: lineHint.explanation, line };
        }
        if (/EOF|unexpected end/i.test(cleanMsg)) {
            return {
                errType: 'SyntaxError',
                title: "SyntaxError: unexpected EOF (unclosed bracket or quote)",
                explanation: "نهاية غير متوقعة للكود: تأكد من إغلاق كافة الأقواس ( ) [ ] { } وعلامات التنصيص.",
                line
            };
        }
        if (/cannot assign to literal/i.test(cleanMsg)) {
            return {
                errType: 'SyntaxError',
                title: "SyntaxError: cannot assign to literal",
                explanation: "لا يمكن إسناد قيمة (=) إلى رقم أو نص ثابت مباشرة.",
                line
            };
        }
        const msgOut = (/bad input/i.test(cleanMsg) || !cleanMsg) ? 'invalid syntax' : cleanMsg;
        return {
            errType: 'SyntaxError',
            title: `SyntaxError: ${msgOut}`,
            explanation: "خطأ في صياغة الكود: راجع الأقواس أو النقطتين ':' أو الفواصل أو الكلمات المفتاحية.",
            line
        };
    }

    // 3. IndentationError / TabError
    if (errType === 'IndentationError' || errType === 'TabError') {
        if (/expected an indented block/i.test(cleanMsg)) {
            return {
                errType: 'IndentationError',
                title: 'IndentationError: expected an indented block',
                explanation: "يجب وضع مسافة بادئة (4 مسافات) للسطر التالي بعد النقطتين (:).",
                line
            };
        }
        if (/unexpected indent/i.test(cleanMsg)) {
            return {
                errType: 'IndentationError',
                title: 'IndentationError: unexpected indent',
                explanation: "توجد مسافة بادئة زائدة غير متوقعة في بداية السطر.",
                line
            };
        }
        return {
            errType: errType,
            title: `${errType}: ${cleanMsg || 'indentation mismatch'}`,
            explanation: "عدم تطابق في المسافات البادئة (Indentation) بين الأسطر.",
            line
        };
    }

    // 4. NameError
    if (errType === 'NameError' || errType === 'UnboundLocalError') {
        const nm = cleanMsg.match(/name '([^']+)' is not defined/i) || cleanMsg.match(/local variable '([^']+)'/i);
        const varName = nm ? nm[1] : '';
        if (varName === 'pritn') {
            return {
                errType,
                title: `NameError: name 'pritn' is not defined`,
                explanation: "خطأ إملائي: المقصود دالة print وليس pritn.",
                line
            };
        }
        return {
            errType,
            title: `${errType}: ${cleanMsg || `name '${varName}' is not defined`}`,
            explanation: varName
                ? `المتغير أو الدالة '${varName}' غير معرّف قبل استخدامه — تحقق من الإملاء أو التعريف.`
                : "تم استخدام اسم متغير أو دالة غير معرّف مسبقاً.",
            line
        };
    }

    // 5. TypeError (عام)
    if (errType === 'TypeError') {
        if (/concatenate|unsupported operand.*str|cannot convert .* to str/i.test(cleanMsg)) {
            return {
                errType,
                title: `TypeError: ${cleanMsg}`,
                explanation: "لا يمكن دمج النص (str) مع رقم مباشرة — حوّل الرقم بـ str() أو استخدم f-string.",
                line
            };
        }
        if (/unsupported operand/i.test(cleanMsg)) {
            return {
                errType,
                title: `TypeError: ${cleanMsg}`,
                explanation: "العملية الحسابية أو المنطقية غير مدعومة بين هذه الأنواع من البيانات.",
                line
            };
        }
        if (/not callable/i.test(cleanMsg)) {
            return {
                errType,
                title: `TypeError: ${cleanMsg}`,
                explanation: "هذا الكائن ليس دالة ولا يمكن استدعاؤه بأقواس ( ) — تأكد من عدم تسمية متغير باسم دالة.",
                line
            };
        }
        if (/not subscriptable/i.test(cleanMsg)) {
            return {
                errType,
                title: `TypeError: ${cleanMsg}`,
                explanation: "هذا النوع لا يدعم الفهرسة بالأقواس المربعة [ ].",
                line
            };
        }
        if (/not iterable/i.test(cleanMsg)) {
            return {
                errType,
                title: `TypeError: ${cleanMsg}`,
                explanation: "هذا النوع لا يمكن التكرار عليه داخل حلقة for أو تحويله لقائمة.",
                line
            };
        }
        if (/does not support item assignment/i.test(cleanMsg)) {
            return {
                errType,
                title: `TypeError: ${cleanMsg}`,
                explanation: "هذا النوع (مثل str أو tuple) غير قابل لتعديل عناصره مباشرة.",
                line
            };
        }
        if (/argument|positional/i.test(cleanMsg)) {
            return {
                errType,
                title: `TypeError: ${cleanMsg}`,
                explanation: "عدد أو نوع المعاملات الممررة للدالة غير مطابق لتعريفها.",
                line
            };
        }
        return {
            errType,
            title: `TypeError: ${cleanMsg}`,
            explanation: "عدم توافق في نوع البيانات المستخدمة في هذه العملية.",
            line
        };
    }

    // 6. ValueError
    if (errType === 'ValueError') {
        if (/invalid literal for int|could not convert/i.test(cleanMsg)) {
            return {
                errType,
                title: `ValueError: ${cleanMsg}`,
                explanation: "القيمة النصية لا تمثل رقماً صالحاً للتحويل.",
                line
            };
        }
        if (/unpack/i.test(cleanMsg)) {
            return {
                errType,
                title: `ValueError: ${cleanMsg}`,
                explanation: "عدد المتغيرات لا يطابق عدد العناصر عند التفكيك (Unpacking).",
                line
            };
        }
        if (/not in list/i.test(cleanMsg)) {
            return {
                errType,
                title: `ValueError: ${cleanMsg}`,
                explanation: "العنصر المطلوب غير موجود داخل القائمة.",
                line
            };
        }
        return {
            errType,
            title: `ValueError: ${cleanMsg}`,
            explanation: "نوع البيانات صحيح لكن القيمة نفسها غير صالحة لهذه العملية.",
            line
        };
    }

    // 7. IndexError
    if (errType === 'IndexError') {
        return {
            errType,
            title: `IndexError: ${cleanMsg || 'index out of range'}`,
            explanation: "الفهرس المطلوب خارج حدود القائمة أو النص أو الصف (تذكّر أن العدّ يبدأ من 0).",
            line
        };
    }

    // 8. KeyError
    if (errType === 'KeyError') {
        return {
            errType,
            title: `KeyError: ${cleanMsg}`,
            explanation: "المفتاح المطلوب غير موجود في القاموس (استخدم .get() لتجنب الخطأ).",
            line
        };
    }

    // 9. AttributeError
    if (errType === 'AttributeError') {
        const attrMatch = cleanMsg.match(/'?([^']+)'?\s+object has no attribute\s+'([^']+)'/i);
        return {
            errType,
            title: `AttributeError: ${cleanMsg}`,
            explanation: attrMatch
                ? `الكائن من نوع '${attrMatch[1]}' لا يمتلك الميثود أو الخاصية '${attrMatch[2]}'.`
                : "الميثود أو الخاصية المطلوبة غير موجودة في هذا الكائن.",
            line
        };
    }

    // 10. ZeroDivisionError
    if (errType === 'ZeroDivisionError') {
        return {
            errType,
            title: `ZeroDivisionError: ${cleanMsg || 'division by zero'}`,
            explanation: "لا يمكن القسمة أو حساب باقي القسمة على صفر (0).",
            line
        };
    }

    // 11. ImportError / ModuleNotFoundError
    if (errType === 'ImportError' || errType === 'ModuleNotFoundError') {
        return {
            errType,
            title: `${errType}: ${cleanMsg}`,
            explanation: "المكتبة المطلوبة غير متوفرة في البيئة الحالية أو اسمها مكتوب بشكل خاطئ.",
            line
        };
    }

    // 12. RecursionError
    if (errType === 'RecursionError') {
        return {
            errType,
            title: `RecursionError: maximum recursion depth exceeded`,
            explanation: "تكرر استدعاء الدالة لنفسها بشكل لانهائي — تأكد من وجود شرط توقف.",
            line
        };
    }

    return {
        errType: errType || 'Error',
        title: cleanMsg ? `${errType}: ${cleanMsg}` : rawStr,
        explanation: "حدث خطأ أثناء تنفيذ الكود — راجع السطر المشار إليه.",
        line
    };
}

function renderTerminalError(outputElement, err, code = '') {
    if (!outputElement) return;
    const info = explainPythonError(err, code);
    const errWrap = document.createElement('div');
    errWrap.className = 'term-error';

    const titleLine = document.createElement('div');
    titleLine.className = 'term-error-title';
    const lineTag = info.line ? ` (line ${info.line})` : '';
    titleLine.textContent = `❌ ${info.title}${lineTag}`;
    errWrap.appendChild(titleLine);

    if (info.explanation) {
        const explainLine = document.createElement('div');
        explainLine.className = 'term-error-explain';
        explainLine.textContent = `💡 ${info.explanation}`;
        errWrap.appendChild(explainLine);
    }

    outputElement.appendChild(errWrap);
    outputElement.scrollTop = outputElement.scrollHeight;
}

// دالة التشغيل المباشرة السريعة بدون أي تأخير أو وميض لرسائل قديمة
function runPythonSmart(code, outputElement, runButton, originalButtonHtml) {
    if (outputElement) outputElement.innerHTML = '';

    return runWithSkulpt(code, outputElement)
        .catch((err) => {
            renderTerminalError(outputElement, err, code);
        })
        .finally(() => {
            if (runButton && originalButtonHtml) {
                runButton.innerHTML = originalButtonHtml;
            }
        });
}

function ensureSkulptLoaded() {
    loadSkulptDirect().catch(() => {});
    return Promise.resolve();
}

// تحميل هادئ بعد اكتمال تحميل الموقع بـ 2 ثانية
// تهيئة محرك بايثون الخفيف عند الحاجة دون أخطاء في الكونسول

// ميزة سحب شاشة مخرجات بايثون للأعلى والأسفل بحرية تامة
const terminalResizer = document.getElementById('terminal-resizer');
if (terminalResizer && codeTerminal) {
    let isDragging = false;
    let startY = 0;
    let startHeight = 0;

    const onPointerDown = (e) => {
        isDragging = true;
        startY = e.clientY || (e.touches && e.touches[0].clientY);
        startHeight = codeTerminal.offsetHeight;
        terminalResizer.classList.add('is-dragging');
        document.body.style.userSelect = 'none';
        document.addEventListener('pointermove', onPointerMove);
        document.addEventListener('pointerup', onPointerUp);
        document.addEventListener('touchmove', onPointerMove, { passive: false });
        document.addEventListener('touchend', onPointerUp);
    };

    const onPointerMove = (e) => {
        if (!isDragging) return;
        const currentY = e.clientY || (e.touches && e.touches[0].clientY);
        const deltaY = startY - currentY;
        const newHeight = Math.max(90, Math.min(window.innerHeight * 0.75, startHeight + deltaY));
        codeTerminal.style.height = `${newHeight}px`;
        if (e.cancelable) e.preventDefault();
    };

    const onPointerUp = () => {
        if (!isDragging) return;
        isDragging = false;
        terminalResizer.classList.remove('is-dragging');
        document.body.style.userSelect = '';
        document.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('pointerup', onPointerUp);
        document.removeEventListener('touchmove', onPointerMove);
        document.removeEventListener('touchend', onPointerUp);
    };

    terminalResizer.addEventListener('pointerdown', onPointerDown);
    terminalResizer.addEventListener('touchstart', onPointerDown, { passive: false });
}

if (clearTerminalBtn && terminalOutput) {
    clearTerminalBtn.addEventListener('click', () => {
        terminalOutput.innerHTML = '';
    });
}

if (closeTerminalBtn && codeTerminal) {
    closeTerminalBtn.addEventListener('click', () => {
        codeTerminal.classList.add('hidden');
    });
}

let activeTerminalInputResolver = null;

function promptTerminalInput(containerElement, promptText) {
    return new Promise((resolve) => {
        activeTerminalInputResolver = (val) => {
            activeTerminalInputResolver = null;
            resolve(val !== undefined && val !== null ? val : '');
        };

        if (!containerElement) {
            const val = window.prompt(promptText || 'أدخل قيمة input():');
            return activeTerminalInputResolver(val !== null ? val : '');
        }

        const inputLine = document.createElement('div');
        inputLine.className = 'term-input-line';

        if (promptText) {
            const promptSpan = document.createElement('span');
            promptSpan.className = 'term-input-prompt';
            promptSpan.textContent = promptText;
            inputLine.appendChild(promptSpan);
        }

        const inputElem = document.createElement('input');
        inputElem.type = 'text';
        inputElem.className = 'term-inline-input';
        inputElem.spellcheck = false;
        inputElem.autocomplete = 'off';
        inputLine.appendChild(inputElem);

        containerElement.appendChild(inputLine);
        containerElement.scrollTop = containerElement.scrollHeight;

        setTimeout(() => inputElem.focus(), 25);

        const onContainerClick = (e) => {
            if (e.target !== inputElem && document.body.contains(inputElem)) {
                inputElem.focus();
            }
        };
        containerElement.addEventListener('click', onContainerClick);

        inputElem.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                e.stopPropagation();
                const value = inputElem.value;
                containerElement.removeEventListener('click', onContainerClick);

                inputLine.remove();
                if (promptText) {
                    containerElement.appendChild(document.createTextNode(promptText));
                }
                const enteredText = document.createElement('span');
                enteredText.style.color = '#38bdf8';
                enteredText.style.fontWeight = '600';
                enteredText.textContent = value + '\n';
                containerElement.appendChild(enteredText);
                containerElement.scrollTop = containerElement.scrollHeight;

                if (activeTerminalInputResolver) {
                    activeTerminalInputResolver(value);
                } else {
                    resolve(value);
                }
            }
        });
    });
}

if (runCodeOnlineBtn) {
    runCodeOnlineBtn.addEventListener('click', async () => {
        const codeToRun = currentLessonCode || '';
        if (!codeToRun.trim()) return;

        if (codeTerminal) codeTerminal.classList.remove('hidden');

        const btnOrigHtml = runCodeOnlineBtn.innerHTML;
        runCodeOnlineBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري التنفيذ...';

        try {
            await runPythonSmart(codeToRun, terminalOutput, runCodeOnlineBtn, btnOrigHtml);
            if (typeof window.trackCampaignEvent === 'function') {
                window.trackCampaignEvent('run_python_code', { lesson_id: currentLessonId });
            }
        } catch (err) {
            renderTerminalError(terminalOutput, err, codeToRun);
        } finally {
            runCodeOnlineBtn.innerHTML = btnOrigHtml;
        }
    });
}

// ========================================================
// مختبر بايثون التفاعلي الحر (Python Sandbox Modal)
// ========================================================
const sandboxModal = document.getElementById('sandbox-modal');
const openSandboxHeroBtn = document.getElementById('open-sandbox-hero-btn');
const navSandboxLink = document.getElementById('nav-sandbox-link');
const closeSandboxModalBtn = document.getElementById('close-sandbox-modal');
const sandboxBackBtn = document.getElementById('sandbox-back-btn');
const sandboxCodeEditor = document.getElementById('sandbox-code-editor');
const sandboxPre = document.getElementById('sandbox-pre');
const sandboxHighlightedCode = document.getElementById('sandbox-highlighted-code');
const sandboxTerminalOutput = document.getElementById('sandbox-terminal-output');
const sandboxRunBtn = document.getElementById('sandbox-run-btn');
const sandboxCopyBtn = document.getElementById('sandbox-copy-btn');
const sandboxDownloadBtn = document.getElementById('sandbox-download-btn');
const sandboxClearBtn = document.getElementById('sandbox-clear-btn');
const clearSandboxOutputBtn = document.getElementById('clear-sandbox-output-btn');
const sandboxExecTime = document.getElementById('sandbox-exec-time');

// تحسين قواعد لغة بايثون في مكتبة Prism لتلوين الدوال المدمجة والبيانات المنطقية و None
function enhancePythonPrismGrammar() {
    if (window.Prism && Prism.languages && Prism.languages.python) {
        if (Prism.languages.python.keyword && Prism.languages.python.keyword.source.includes('|print|')) {
            Prism.languages.python.keyword = new RegExp(
                Prism.languages.python.keyword.source.replace('|print|', '|')
            );
        }
        if (Prism.languages.python.builtin && !Prism.languages.python.builtin.source.includes('print|')) {
            Prism.languages.python.builtin = new RegExp(
                Prism.languages.python.builtin.source.replace('\\b(?:', '\\b(?:print|')
            );
        }
        // إزالة True و False و None من الكلمات المفتاحية العادية وتخصيصها كـ boolean لتأخذ نفس لون الأرقام (السماوي الساطع)
        if (Prism.languages.python.keyword) {
            Prism.languages.python.keyword = new RegExp(
                Prism.languages.python.keyword.source.replace(/\b(?:True|False|None)\|?/g, '')
            );
        }
        Prism.languages.python.boolean = /\b(?:True|False|None)\b/;
    }
}
enhancePythonPrismGrammar();

// عناصر واجهة محرر الأكواد الموسعة
const sandboxLineNumbers = document.getElementById('sandbox-line-numbers');
const sandboxCursorPos = document.getElementById('sandbox-cursor-pos');
const sandboxDocStats = document.getElementById('sandbox-doc-stats');
const sandboxDiagnosticPill = document.getElementById('sandbox-diagnostic-pill');
const sandboxShortcutsBtn = document.getElementById('sandbox-shortcuts-btn');
const sandboxShortcutsModal = document.getElementById('sandbox-shortcuts-modal');
const closeShortcutsModalBtn = document.getElementById('close-shortcuts-modal');
const sandboxFontPlus = document.getElementById('sandbox-font-plus');
const sandboxFontMinus = document.getElementById('sandbox-font-minus');

// دالة إظهار إشعارات خفيفة وسريعة داخل المحرر (تم إيقاف التنبيهات لتنفيذ الاختصارات بصمت دون إزعاج)
function showEditorToast(msg, icon = 'fa-check') {
    return;
}

// محرك التشخيص والتحذير الذكي للغة بايثون (Python Diagnostics & Linter) مثل إضافات VS Code
let diagnosticTimer = null;
let currentDiagnostic = null;
let activeLintMarks = [];

// إزالة التعليق الداخلي (# ...) مع احترام النصوص داخل علامات التنصيص
function stripPythonInlineComment(line) {
    let inSingle = false;
    let inDouble = false;
    let escaped = false;
    for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (escaped) {
            escaped = false;
            continue;
        }
        if (ch === '\\') {
            escaped = true;
            continue;
        }
        if (ch === "'" && !inDouble) {
            inSingle = !inSingle;
        } else if (ch === '"' && !inSingle) {
            inDouble = !inDouble;
        } else if (ch === '#' && !inSingle && !inDouble) {
            return line.slice(0, i);
        }
    }
    return line;
}

// فحص علامات التنصيص غير المغلقة بدقة دون التداخل مع الاقتباس داخل نوع آخر أو التعليقات
function findUnclosedQuote(codeOnly) {
    let inSingle = false;
    let inDouble = false;
    let escaped = false;
    for (let i = 0; i < codeOnly.length; i++) {
        const ch = codeOnly[i];
        if (escaped) {
            escaped = false;
            continue;
        }
        if (ch === '\\') {
            escaped = true;
            continue;
        }
        if (ch === "'" && !inDouble) {
            inSingle = !inSingle;
        } else if (ch === '"' && !inSingle) {
            inDouble = !inDouble;
        }
    }
    if (inDouble) return '"';
    if (inSingle) return "'";
    return null;
}

function detectStaticSemanticIssue(lineText, lineNum, codeUpToLine) {
    const codeOnly = stripPythonInlineComment(lineText);
    const trimmed = codeOnly.trim();
    if (!trimmed) return null;

    // 1. كشف إضافة قائمة/قاموس/مجموعة كمفتاح في القاموس أو عنصر في المجموعة (Unhashable type)
    // مثال: d = {[1, 2]: "a"} أو d[[1, 2]] = 1 أو s = {[1, 2]}
    const dictListKeyMatch = codeOnly.match(/\{[^{}]*(\[[^\]]*\])\s*:/);
    if (dictListKeyMatch) {
        const startCh = codeOnly.indexOf(dictListKeyMatch[1]);
        return {
            type: 'error',
            line: lineNum,
            startCh,
            endCh: startCh + dictListKeyMatch[1].length,
            title: 'TypeError: list unhashable type',
            explanation: 'القائمة (list) قابلة للتعديل ولا تصلح كمفتاح قاموس — استخدم tuple بدلاً منها.',
            message: 'TypeError: list unhashable type — القائمة (list) لا تصلح كمفتاح قاموس، استخدم tuple بدلاً منها'
        };
    }

    const subscriptListKeyMatch = codeOnly.match(/[a-zA-Z_]\w*\s*\[(\[[^\]]*\])\]\s*=/);
    if (subscriptListKeyMatch) {
        const startCh = codeOnly.indexOf(subscriptListKeyMatch[1]);
        return {
            type: 'error',
            line: lineNum,
            startCh,
            endCh: startCh + subscriptListKeyMatch[1].length,
            title: 'TypeError: list unhashable type',
            explanation: 'القائمة (list) قابلة للتعديل ولا تصلح كمفتاح قاموس — استخدم tuple بدلاً منها.',
            message: 'TypeError: list unhashable type — القائمة (list) لا تصلح كمفتاح قاموس، استخدم tuple بدلاً منها'
        };
    }

    const setListElemMatch = codeOnly.match(/=\s*\{[^:{}]*(\[[^\]]*\])[^:{}]*\}/);
    if (setListElemMatch) {
        const startCh = codeOnly.indexOf(setListElemMatch[1]);
        return {
            type: 'error',
            line: lineNum,
            startCh,
            endCh: startCh + setListElemMatch[1].length,
            title: 'TypeError: list unhashable type',
            explanation: 'لا يمكن وضع قائمة (list) داخل مجموعة (set) لأنها غير قابلة للتجزئة (unhashable).',
            message: 'TypeError: list unhashable type — لا يمكن وضع قائمة (list) داخل مجموعة (set)'
        };
    }

    // 2. كشف القسمة الصفرية المباشرة (x / 0, x // 0, x % 0)
    const zeroDivMatch = codeOnly.match(/(\/\/|\/|%)\s*0(?:\.0+)?\b(?![\d.])/);
    if (zeroDivMatch && !/["']/.test(codeOnly.slice(0, zeroDivMatch.index))) {
        const startCh = zeroDivMatch.index;
        return {
            type: 'error',
            line: lineNum,
            startCh,
            endCh: startCh + zeroDivMatch[0].length,
            title: 'ZeroDivisionError: division by zero',
            explanation: 'لا يمكن القسمة أو حساب باقي القسمة على صفر (0).',
            message: 'ZeroDivisionError: division by zero — لا يمكن القسمة على صفر'
        };
    }

    // 3. كشف استدعاء ميثود غير موجود على كائن معروف النوع (AttributeError)
    if (typeof inferPythonType === 'function' && typeof PYTHON_TYPE_METHODS !== 'undefined') {
        const methodCallRegex = /\b([a-zA-Z_]\w*)\.([a-zA-Z_]\w*)\s*\(/g;
        let mc;
        while ((mc = methodCallRegex.exec(codeOnly)) !== null) {
            const before = codeOnly.slice(0, mc.index);
            const singleQuotes = (before.match(/'/g) || []).length;
            const doubleQuotes = (before.match(/"/g) || []).length;
            if (singleQuotes % 2 !== 0 || doubleQuotes % 2 !== 0) continue;

            const objName = mc[1];
            const methodName = mc[2];
            const objType = inferPythonType(codeUpToLine, objName);
            if (objType && PYTHON_TYPE_METHODS[objType]) {
                const hasMethod = PYTHON_TYPE_METHODS[objType].some(m => m.name === methodName);
                if (!hasMethod) {
                    const startCh = mc.index + objName.length + 1;
                    return {
                        type: 'error',
                        line: lineNum,
                        startCh,
                        endCh: startCh + methodName.length,
                        title: `AttributeError: '${objType}' object has no attribute '${methodName}'`,
                        explanation: `الكائن من نوع '${objType}' لا يمتلك الميثود '${methodName}'.`,
                        message: `AttributeError: '${objType}' لا يمتلك الميثود '${methodName}'`
                    };
                }
            }
        }
    }

    return null;
}

function runPythonDiagnostics() {
    clearTimeout(diagnosticTimer);
    diagnosticTimer = setTimeout(() => {
        const code = sandboxCM ? sandboxCM.getValue() : (sandboxCodeEditor ? sandboxCodeEditor.value : '');
        if (!code.trim()) {
            currentDiagnostic = null;
            renderDiagnostics(null);
            return;
        }

        let diag = null;
        const lines = code.split('\n');
        let inTripleQuote = null;

        // 1. فحص القواعد الشائعة والتحذيرات السريعة والأخطاء الدلالية الواضحة
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const rawTrimmed = line.trim();
            const lineNum = i + 1;

            if (rawTrimmed.startsWith('#') || rawTrimmed === '') continue;

            // تتبع النصوص متعددة الأسطر (""" أو ''') لتجنب تحذيرات خاطئة
            if (inTripleQuote) {
                if (line.includes(inTripleQuote)) {
                    inTripleQuote = null;
                }
                continue;
            }
            const codeOnly = stripPythonInlineComment(line);
            const trimmed = codeOnly.trim();
            if (!trimmed) continue;

            if (trimmed.includes('"""') || trimmed.includes("'''")) {
                const tripleToken = trimmed.includes('"""') ? '"""' : "'''";
                const count = trimmed.split(tripleToken).length - 1;
                if (count % 2 !== 0) inTripleQuote = tripleToken;
                continue;
            }

            // التحقق من خطأ كتابة pritn بدلاً من print
            if (/\bpritn\s*\(/.test(trimmed)) {
                const idx = codeOnly.indexOf('pritn');
                diag = {
                    type: 'warning',
                    line: lineNum,
                    startCh: idx >= 0 ? idx : undefined,
                    endCh: idx >= 0 ? idx + 5 : undefined,
                    title: "NameError: name 'pritn' is not defined",
                    explanation: "خطأ إملائي: المقصود دالة print وليس pritn.",
                    message: `تنبيه: خطأ إملائي في كتابة pritn (المقصود print)`
                };
                break;
            }

            // التحقق من انتهاء جمل التحكم والتعريفات بنقطتين ':'
            if (/^(if|elif|else|for|while|def|class|try|except|finally|with)(\s+.*)?$/.test(trimmed) &&
                !trimmed.endsWith(':') && !trimmed.endsWith('\\')) {
                diag = {
                    type: 'error',
                    line: lineNum,
                    title: "SyntaxError: expected ':'",
                    explanation: "ينقص السطر نقطتان ':' في نهايته.",
                    message: `SyntaxError: expected ':' — ينقص السطر نقطتان ':' في نهايته`
                };
                break;
            }

            // التحقق من استخدام = بدلاً من == داخل شروط if / elif / while
            if (/^(if|elif|while)\s+[^=!<>]=[^=]/.test(trimmed)) {
                diag = {
                    type: 'error',
                    line: lineNum,
                    title: "SyntaxError: invalid syntax ('=' instead of '==')",
                    explanation: "استخدم '==' للمقارنة الشرطية بدلاً من '='.",
                    message: `SyntaxError: invalid syntax — استخدم '==' للمقارنة بدلاً من '='`
                };
                break;
            }

            // فحص علامات الاقتباس غير المغلقة في سطر واحد (خارج التعليقات)
            const unclosed = findUnclosedQuote(codeOnly);
            if (unclosed === '"' || unclosed === "'") {
                diag = {
                    type: 'error',
                    line: lineNum,
                    title: "SyntaxError: unterminated string literal",
                    explanation: `علامة التنصيص (${unclosed}) مفتوحة ولم تُغلق في هذا السطر.`,
                    message: `SyntaxError: unterminated string — علامة التنصيص (${unclosed}) غير مغلقة`
                };
                break;
            }

            // فحص الأخطاء الدلالية السريعة (مثل list unhashable type والقسمة على صفر والميثود الخاطئ)
            const semanticDiag = detectStaticSemanticIssue(line, lineNum, lines.slice(0, i + 1).join('\n'));
            if (semanticDiag) {
                diag = semanticDiag;
                break;
            }
        }

        // 2. فحص هيكلي عميق بواسطة محلل بايثون (Skulpt AST Parser) إذا كان محملاً ومهيأً
        if (!diag && window.Sk && window.Sk.parse) {
            try {
                if (typeof window.Sk.configure === 'function' && (!window.Sk.__future__ || window.Sk.__future__.python3 === undefined)) {
                    window.Sk.configure({ __future__: window.Sk.python3 || {} });
                }
                window.Sk.parse("<stdin>", code);
                diag = null; // الكود سليم بنسبة 100%
            } catch (err) {
                const isSkulptErr = err && (err.tp$name || (window.Sk && window.Sk.builtin && err instanceof window.Sk.builtin.BaseException));
                if (isSkulptErr) {
                    const explained = explainPythonError(err, code);
                    const errLine = explained.line || 1;
                    // التأكد من عدم وضع خطأ على سطر مهمش أو فارغ، والرجوع لأقرب سطر كود فعلي
                    let safeIdx = Math.min(lines.length - 1, Math.max(0, errLine - 1));
                    while (safeIdx > 0) {
                        const candidate = stripPythonInlineComment(lines[safeIdx] || '').trim();
                        if (candidate && !(lines[safeIdx] || '').trim().startsWith('#')) break;
                        safeIdx--;
                    }
                    const finalCandidate = stripPythonInlineComment(lines[safeIdx] || '').trim();
                    if (finalCandidate && !(lines[safeIdx] || '').trim().startsWith('#')) {
                        diag = {
                            type: 'error',
                            line: safeIdx + 1,
                            title: explained.title,
                            explanation: explained.explanation,
                            message: `${explained.title} — ${explained.explanation}`
                        };
                    }
                }
            }
        }

        currentDiagnostic = diag;
        renderDiagnostics(diag);
    }, 350);
}

function renderDiagnostics(diag) {
    // إزالة الخطوط السابقة من المحرر
    if (activeLintMarks && activeLintMarks.length > 0) {
        activeLintMarks.forEach(m => {
            try { m.clear(); } catch(e) {}
        });
        activeLintMarks = [];
    }

    // إزالة شريط التشخيص السفلي والاكتفاء بظهور الرسالة في الترمنال عند التشغيل
    const existingDiagBar = document.getElementById('sandbox-diagnostic-bar');
    if (existingDiagBar) existingDiagBar.remove();

    // إضافة خط متعرج في موضع الخطأ الفعلي أو نهاية السطر (بدون تلميحة عند الوقوف عليه)
    if (sandboxCM && diag && diag.line) {
        const lineIdx = Math.max(0, diag.line - 1);
        if (lineIdx < sandboxCM.lineCount()) {
            const lineStr = sandboxCM.getLine(lineIdx) || '';
            const rawTrimmed = lineStr.trim();
            const codePart = stripPythonInlineComment(lineStr).replace(/\s+$/, '');
            if (!rawTrimmed.startsWith('#') && codePart.trim().length > 0) {
                const firstNonSpace = Math.max(0, codePart.search(/\S/));
                let startCh = (typeof diag.startCh === 'number') ? diag.startCh : Math.max(firstNonSpace, codePart.length - Math.min(4, Math.max(1, codePart.length - firstNonSpace)));
                let endCh = (typeof diag.endCh === 'number') ? diag.endCh : codePart.length;
                if (endCh <= startCh) {
                    startCh = firstNonSpace;
                    endCh = codePart.length;
                }
                const markCls = diag.type === 'error' ? 'cm-lint-err' : 'cm-lint-warn';
                try {
                    const mark = sandboxCM.markText(
                        { line: lineIdx, ch: startCh },
                        { line: lineIdx, ch: endCh },
                        { className: markCls }
                    );
                    activeLintMarks.push(mark);
                } catch(e) {}
            }
        }
    }

    if (sandboxDiagnosticPill) {
        if (!diag) {
            sandboxDiagnosticPill.className = 'status-diagnostic status-ok';
            sandboxDiagnosticPill.innerHTML = '<i class="fa-solid fa-circle-check"></i> بايثون: الكود سليم 100%';
            sandboxDiagnosticPill.title = 'لا توجد أخطاء بناء جملة في الكود';
            sandboxDiagnosticPill.onclick = null;
        } else if (diag.type === 'error') {
            sandboxDiagnosticPill.className = 'status-diagnostic status-error';
            sandboxDiagnosticPill.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> سطر ${diag.line}: ${diag.message}`;
            sandboxDiagnosticPill.title = 'انقر للانتقال إلى سطر الخطأ';
            sandboxDiagnosticPill.onclick = () => goToLine(diag.line);
        } else {
            sandboxDiagnosticPill.className = 'status-diagnostic status-warning';
            sandboxDiagnosticPill.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> سطر ${diag.line}: ${diag.message}`;
            sandboxDiagnosticPill.title = 'انقر للانتقال إلى سطر التحذير';
            sandboxDiagnosticPill.onclick = () => goToLine(diag.line);
        }
    }

    renderLineNumbers(diag);
}

function renderLineNumbers(diag) {
    if (window.sandboxCM || !sandboxLineNumbers || !sandboxCodeEditor) return;
    const lines = (sandboxCodeEditor.value || '').split('\n');
    let html = '';
    for (let i = 1; i <= lines.length; i++) {
        if (diag && diag.line === i) {
            const cls = diag.type === 'error' ? 'line-err' : 'line-warn';
            html += `<span class="${cls}" title="${diag.message}">${i}</span>\n`;
        } else {
            html += i + '\n';
        }
    }
    sandboxLineNumbers.innerHTML = html;
}

function goToLine(lineNum) {
    if (window.sandboxCM) {
        const targetIdx = Math.min(window.sandboxCM.lineCount() - 1, Math.max(0, lineNum - 1));
        window.sandboxCM.setCursor({ line: targetIdx, ch: 0 });
        window.sandboxCM.focus();
        updateCursorStatus();
        return;
    }
    if (!sandboxCodeEditor) return;
    const lines = sandboxCodeEditor.value.split('\n');
    let pos = 0;
    for (let i = 0; i < lineNum - 1 && i < lines.length; i++) {
        pos += lines[i].length + 1;
    }
    sandboxCodeEditor.focus();
    sandboxCodeEditor.selectionStart = sandboxCodeEditor.selectionEnd = pos;
    updateCursorStatus();
}

// تحديث مؤشرات السطر والعمود والإحصائيات
function updateCursorStatus() {
    if (window.sandboxCM) {
        const cursor = window.sandboxCM.getCursor();
        const lineNum = cursor.line + 1;
        const colNum = cursor.ch + 1;
        const totalLines = window.sandboxCM.lineCount();
        const val = window.sandboxCM.getValue();
        if (sandboxCursorPos) {
            sandboxCursorPos.innerHTML = `<i class="fa-solid fa-location-crosshairs"></i> سطر ${lineNum}، عمود ${colNum}`;
        }
        if (sandboxDocStats) {
            sandboxDocStats.textContent = `${totalLines} أسطر | ${val.length} حرف`;
        }
        return;
    }

    if (!sandboxCodeEditor) return;
    const val = sandboxCodeEditor.value || '';
    const pos = sandboxCodeEditor.selectionStart || 0;
    const linesUpToCursor = val.substring(0, pos).split('\n');
    const lineNum = linesUpToCursor.length;
    const colNum = linesUpToCursor[linesUpToCursor.length - 1].length + 1;
    const totalLines = val.split('\n').length;
    
    if (sandboxCursorPos) {
        sandboxCursorPos.innerHTML = `<i class="fa-solid fa-location-crosshairs"></i> سطر ${lineNum}، عمود ${colNum}`;
    }
    if (sandboxDocStats) {
        sandboxDocStats.textContent = `${totalLines} أسطر | ${val.length} حرف`;
    }
}

function updateSandboxHighlight() {
    if (window.sandboxCM) {
        window.sandboxCM.refresh();
        updateCursorStatus();
        return;
    }
    if (!sandboxCodeEditor || !sandboxHighlightedCode) return;
    let code = sandboxCodeEditor.value || '';
    if (code.endsWith('\n')) code += ' ';
    sandboxHighlightedCode.textContent = code;
    if (window.Prism) {
        enhancePythonPrismGrammar();
        Prism.highlightElement(sandboxHighlightedCode);
    }
    
    // تحديث أرقام الأسطر التلقائية مع علامات التحذير
    renderLineNumbers(currentDiagnostic);
    
    // تشغيل فحص الأخطاء والتحذيرات اللحظي
    runPythonDiagnostics();
    
    updateCursorStatus();
}

// التحكم بحجم خط المحرر (A+ / A-)
let currentEditorFontSize = 15;
function setEditorFontSize(size) {
    currentEditorFontSize = Math.min(24, Math.max(12, size));
    const sizePx = currentEditorFontSize + 'px';
    const linePx = Math.round(currentEditorFontSize * 1.6) + 'px';
    
    if (window.sandboxCM) {
        const wrapper = window.sandboxCM.getWrapperElement();
        if (wrapper) {
            wrapper.style.setProperty('font-size', sizePx, 'important');
            wrapper.style.setProperty('line-height', linePx, 'important');
            window.sandboxCM.refresh();
        }
    }

    const editorPanel = document.querySelector('.sandbox-editor-panel');
    if (editorPanel) {
        editorPanel.style.setProperty('--editor-font-size', sizePx);
        editorPanel.style.setProperty('--editor-line-height', linePx);
    }
    if (sandboxCodeEditor) {
        sandboxCodeEditor.style.setProperty('font-size', sizePx, 'important');
        sandboxCodeEditor.style.setProperty('line-height', linePx, 'important');
    }
    if (sandboxPre) {
        sandboxPre.style.setProperty('font-size', sizePx, 'important');
        sandboxPre.style.setProperty('line-height', linePx, 'important');
    }
    if (sandboxHighlightedCode) {
        sandboxHighlightedCode.style.setProperty('font-size', sizePx, 'important');
        sandboxHighlightedCode.style.setProperty('line-height', linePx, 'important');
    }
    if (sandboxLineNumbers) {
        sandboxLineNumbers.style.setProperty('font-size', sizePx, 'important');
        sandboxLineNumbers.style.setProperty('line-height', linePx, 'important');
    }
}
if (sandboxFontPlus) sandboxFontPlus.addEventListener('click', () => setEditorFontSize(currentEditorFontSize + 2));
if (sandboxFontMinus) sandboxFontMinus.addEventListener('click', () => setEditorFontSize(currentEditorFontSize - 2));

// نافذة دليل الاختصارات
if (sandboxShortcutsBtn && sandboxShortcutsModal) {
    sandboxShortcutsBtn.addEventListener('click', () => {
        sandboxShortcutsModal.classList.add('show');
    });
}
if (closeShortcutsModalBtn && sandboxShortcutsModal) {
    closeShortcutsModalBtn.addEventListener('click', () => {
        sandboxShortcutsModal.classList.remove('show');
    });
}
if (sandboxShortcutsModal) {
    sandboxShortcutsModal.addEventListener('click', (e) => {
        if (e.target === sandboxShortcutsModal) {
            sandboxShortcutsModal.classList.remove('show');
        }
    });
}

// سجل التراجع والتقدم (Undo / Redo History Stack)
const sandboxHistory = [];
let sandboxHistoryIndex = -1;
const MAX_SANDBOX_HISTORY = 200;
let historyDebounceTimer = null;

function saveSandboxHistory(immediate = false) {
    if (!sandboxCodeEditor) return;
    const currentVal = sandboxCodeEditor.value;
    const pos = sandboxCodeEditor.selectionStart;
    
    const pushState = () => {
        if (sandboxHistoryIndex >= 0 && sandboxHistory[sandboxHistoryIndex].val === currentVal) {
            return;
        }
        if (sandboxHistoryIndex < sandboxHistory.length - 1) {
            sandboxHistory.splice(sandboxHistoryIndex + 1);
        }
        sandboxHistory.push({ val: currentVal, pos });
        if (sandboxHistory.length > MAX_SANDBOX_HISTORY) {
            sandboxHistory.shift();
        }
        sandboxHistoryIndex = sandboxHistory.length - 1;

        try {
            localStorage.setItem('shefra_sandbox_code', currentVal);
        } catch (_) {}
    };

    if (immediate) {
        if (historyDebounceTimer) clearTimeout(historyDebounceTimer);
        pushState();
    } else {
        if (historyDebounceTimer) clearTimeout(historyDebounceTimer);
        historyDebounceTimer = setTimeout(pushState, 350);
    }
}

function undoSandbox() {
    if (window.sandboxCM) {
        window.sandboxCM.undo();
        window.sandboxCM.focus();
        return;
    }
    if (historyDebounceTimer) {
        clearTimeout(historyDebounceTimer);
        historyDebounceTimer = null;
    }
    if (sandboxHistoryIndex > 0) {
        sandboxHistoryIndex--;
        const state = sandboxHistory[sandboxHistoryIndex];
        sandboxCodeEditor.value = state.val;
        sandboxCodeEditor.selectionStart = sandboxCodeEditor.selectionEnd = state.pos;
        updateSandboxHighlight();
        showEditorToast('تراجع (Undo)', 'fa-rotate-left');
    }
}

function redoSandbox() {
    if (window.sandboxCM) {
        window.sandboxCM.redo();
        window.sandboxCM.focus();
        return;
    }
    if (historyDebounceTimer) {
        clearTimeout(historyDebounceTimer);
        historyDebounceTimer = null;
    }
    if (sandboxHistoryIndex < sandboxHistory.length - 1) {
        sandboxHistoryIndex++;
        const state = sandboxHistory[sandboxHistoryIndex];
        sandboxCodeEditor.value = state.val;
        sandboxCodeEditor.selectionStart = sandboxCodeEditor.selectionEnd = state.pos;
        updateSandboxHighlight();
        showEditorToast('تقدم (Redo)', 'fa-rotate-right');
    }
}

// دوال الإجراءات البرمجية القابلة للاستخدام عبر أزرار شريط الأدوات والاختصارات معاً:
function toggleSandboxComment() {
    if (window.sandboxCM) {
        toggleCommentCM(window.sandboxCM);
        window.sandboxCM.focus();
        return;
    }
    if (!sandboxCodeEditor) return;
    const val = sandboxCodeEditor.value;
    const start = sandboxCodeEditor.selectionStart;
    const end = sandboxCodeEditor.selectionEnd;
    const lineStart = val.lastIndexOf('\n', start - 1) + 1;
    const lineEnd = val.indexOf('\n', end);
    const effectiveEnd = lineEnd === -1 ? val.length : lineEnd;
    const lines = val.substring(lineStart, effectiveEnd).split('\n');
    
    const allCommented = lines.every(l => l.trim() === '' || l.trim().startsWith('#'));
    let newLines;
    if (allCommented) {
        newLines = lines.map(l => l.replace(/^(\s*)# ?/, '$1'));
    } else {
        newLines = lines.map(l => l.trim() === '' ? l : '# ' + l);
    }
    
    const replaced = newLines.join('\n');
    sandboxCodeEditor.value = val.substring(0, lineStart) + replaced + val.substring(effectiveEnd);
    sandboxCodeEditor.selectionStart = lineStart;
    sandboxCodeEditor.selectionEnd = lineStart + replaced.length;
    saveSandboxHistory();
    updateSandboxHighlight();
    showEditorToast(allCommented ? 'تم إلغاء التهميش' : 'تم تهميش الكود (#)', 'fa-hashtag');
}

function duplicateSandboxLine(isUp = false) {
    if (window.sandboxCM) {
        duplicateLineCM(window.sandboxCM, isUp);
        window.sandboxCM.focus();
        return;
    }
    if (!sandboxCodeEditor) return;
    const val = sandboxCodeEditor.value;
    const start = sandboxCodeEditor.selectionStart;
    const end = sandboxCodeEditor.selectionEnd;
    const lineStart = val.lastIndexOf('\n', start - 1) + 1;
    const lineEnd = val.indexOf('\n', end);
    const effectiveEnd = lineEnd === -1 ? val.length : lineEnd;
    const isFullLineSelected = (start === lineStart && end === effectiveEnd);

    if (start !== end && !isFullLineSelected) {
        // تكرار النص المحدد فقط
        const selectedText = val.substring(start, end);
        sandboxCodeEditor.value = val.substring(0, end) + selectedText + val.substring(end);
        sandboxCodeEditor.selectionStart = end;
        sandboxCodeEditor.selectionEnd = end + selectedText.length;
    } else {
        // تكرار السطر بالكامل في سطر جديد
        const lineContent = val.substring(lineStart, effectiveEnd);
        if (isUp) {
            sandboxCodeEditor.value = val.substring(0, lineStart) + lineContent + '\n' + val.substring(lineStart);
            sandboxCodeEditor.selectionStart = start;
            sandboxCodeEditor.selectionEnd = end;
        } else {
            sandboxCodeEditor.value = val.substring(0, effectiveEnd) + '\n' + lineContent + val.substring(effectiveEnd);
            const offset = lineContent.length + 1;
            sandboxCodeEditor.selectionStart = start + offset;
            sandboxCodeEditor.selectionEnd = end + offset;
        }
    }
    saveSandboxHistory(true);
    updateSandboxHighlight();
    showEditorToast(isUp ? 'تم تكرار السطر لأعلى [Shift + Alt + ↑]' : 'تم تكرار السطر لأسفل [Shift + Alt + ↓]', 'fa-clone');
}

function formatSandboxCode() {
    if (window.sandboxCM) {
        formatCodeCM(window.sandboxCM);
        window.sandboxCM.focus();
        return;
    }
    if (!sandboxCodeEditor) return;
    let code = sandboxCodeEditor.value;
    if (!code.trim()) return;

    const lines = code.split('\n');
    const formattedLines = lines.map(line => {
        let trimmedRight = line.replace(/\s+$/, '');
        if (!trimmedRight.includes('"') && !trimmedRight.includes("'") && !trimmedRight.trim().startsWith('#')) {
            trimmedRight = trimmedRight
                .replace(/\s*([=+\-*/<>]=?|==|!=)\s*/g, ' $1 ')
                .replace(/\s*,\s*/g, ', ')
                .replace(/\s*:\s*$/, ':');
        }
        return trimmedRight;
    });

    const newCode = formattedLines.join('\n');
    sandboxCodeEditor.value = newCode;
    saveSandboxHistory();
    updateSandboxHighlight();
    showEditorToast('تم تنسيق وترتيب الكود بنجاح ✨', 'fa-wand-magic-sparkles');
}

// منظومة البحث والاستبدال المدمجة (Find & Replace Widget)
const sandboxFindWidget = document.getElementById('sandbox-find-widget');
const sandboxFindBtn = document.getElementById('sandbox-find-btn');
const findInput = document.getElementById('find-input');
const replaceInput = document.getElementById('replace-input');
const findCount = document.getElementById('find-count');
const findNextBtn = document.getElementById('find-next-btn');
const findPrevBtn = document.getElementById('find-prev-btn');
const replaceOneBtn = document.getElementById('replace-one-btn');
const replaceAllBtn = document.getElementById('replace-all-btn');
const closeFindBtn = document.getElementById('close-find-btn');

let findMatches = [];
let currentMatchIndex = -1;

function openFindWidget() {
    if (!sandboxFindWidget) return;
    sandboxFindWidget.classList.remove('hidden');
    if (findInput) {
        if (window.sandboxCM && window.sandboxCM.somethingSelected()) {
            const sel = window.sandboxCM.getSelection();
            if (sel && !sel.includes('\n')) findInput.value = sel;
        }
        findInput.focus();
        findInput.select();
        updateFindMatches(false);
    }
}

function closeFindWidget() {
    if (!sandboxFindWidget) return;
    sandboxFindWidget.classList.add('hidden');
    if (window.sandboxCM) {
        window.sandboxCM.focus();
    } else if (sandboxCodeEditor) {
        sandboxCodeEditor.focus();
    }
}

function updateFindMatches(focusEditor = false) {
    if (!findInput || !findCount) return;
    const query = findInput.value;
    const code = window.sandboxCM ? window.sandboxCM.getValue() : (sandboxCodeEditor ? sandboxCodeEditor.value : '');
    findMatches = [];
    currentMatchIndex = -1;

    if (!query) {
        findCount.textContent = '0/0';
        return;
    }

    let pos = 0;
    const lowerCode = code.toLowerCase();
    const lowerQuery = query.toLowerCase();

    while ((pos = lowerCode.indexOf(lowerQuery, pos)) !== -1) {
        findMatches.push({ start: pos, end: pos + query.length });
        pos += query.length;
    }

    if (findMatches.length > 0) {
        const selStart = window.sandboxCM
            ? window.sandboxCM.indexFromPos(window.sandboxCM.getCursor('from'))
            : (sandboxCodeEditor ? sandboxCodeEditor.selectionStart : 0);
        currentMatchIndex = findMatches.findIndex(m => m.start >= selStart);
        if (currentMatchIndex === -1) currentMatchIndex = 0;
        selectCurrentMatch(focusEditor);
    } else {
        findCount.textContent = '0/0';
    }
}

function selectCurrentMatch(focusEditor = true) {
    if (findMatches.length === 0 || currentMatchIndex === -1) {
        if (findCount) findCount.textContent = '0/0';
        return;
    }
    const match = findMatches[currentMatchIndex];
    if (window.sandboxCM) {
        const fromPos = window.sandboxCM.posFromIndex(match.start);
        const toPos = window.sandboxCM.posFromIndex(match.end);
        window.sandboxCM.setSelection(fromPos, toPos);
        window.sandboxCM.scrollIntoView({ from: fromPos, to: toPos }, 60);
        if (focusEditor) window.sandboxCM.focus();
    } else if (sandboxCodeEditor) {
        if (focusEditor) sandboxCodeEditor.focus();
        sandboxCodeEditor.selectionStart = match.start;
        sandboxCodeEditor.selectionEnd = match.end;
    }
    if (findCount) findCount.textContent = `${currentMatchIndex + 1}/${findMatches.length}`;
}

function findNext() {
    if (findMatches.length === 0) return;
    currentMatchIndex = (currentMatchIndex + 1) % findMatches.length;
    selectCurrentMatch(false);
}

function findPrev() {
    if (findMatches.length === 0) return;
    currentMatchIndex = (currentMatchIndex - 1 + findMatches.length) % findMatches.length;
    selectCurrentMatch(false);
}

function replaceCurrentMatch() {
    if (findMatches.length === 0 || currentMatchIndex === -1 || !replaceInput) return;
    const match = findMatches[currentMatchIndex];
    const rep = replaceInput.value;
    if (window.sandboxCM) {
        const fromPos = window.sandboxCM.posFromIndex(match.start);
        const toPos = window.sandboxCM.posFromIndex(match.end);
        window.sandboxCM.replaceRange(rep, fromPos, toPos);
        updateFindMatches(false);
        return;
    }
    const val = sandboxCodeEditor.value;
    sandboxCodeEditor.value = val.substring(0, match.start) + rep + val.substring(match.end);
    saveSandboxHistory();
    updateSandboxHighlight();
    updateFindMatches(false);
}

function replaceAllMatches() {
    if (findMatches.length === 0 || !replaceInput) return;
    const query = findInput.value;
    const rep = replaceInput.value;
    if (!query) return;
    const regex = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    if (window.sandboxCM) {
        const cur = window.sandboxCM.getCursor();
        window.sandboxCM.setValue(window.sandboxCM.getValue().replace(regex, rep));
        window.sandboxCM.setCursor(cur);
        updateFindMatches(false);
        return;
    }
    const val = sandboxCodeEditor.value;
    sandboxCodeEditor.value = val.replace(regex, rep);
    saveSandboxHistory();
    updateSandboxHighlight();
    updateFindMatches(false);
    showEditorToast('تم استبدال كافة التطابقات');
}

if (sandboxFindBtn) sandboxFindBtn.addEventListener('click', openFindWidget);
if (closeFindBtn) closeFindBtn.addEventListener('click', closeFindWidget);
if (findInput) {
    findInput.addEventListener('input', () => updateFindMatches(false));
    findInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (e.shiftKey) findPrev(); else findNext();
        } else if (e.key === 'Escape') {
            closeFindWidget();
        }
    });
}
if (replaceInput) {
    replaceInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            replaceCurrentMatch();
        } else if (e.key === 'Escape') {
            closeFindWidget();
        }
    });
}
if (findNextBtn) findNextBtn.addEventListener('click', findNext);
if (findPrevBtn) findPrevBtn.addEventListener('click', findPrev);
if (replaceOneBtn) replaceOneBtn.addEventListener('click', replaceCurrentMatch);
if (replaceAllBtn) replaceAllBtn.addEventListener('click', replaceAllMatches);

// ربط أزرار شريط الأدوات السريعة
const sandboxUndoBtn = document.getElementById('sandbox-undo-btn');
const sandboxRedoBtn = document.getElementById('sandbox-redo-btn');
const sandboxCommentBtn = document.getElementById('sandbox-comment-btn');
const sandboxDuplicateBtn = document.getElementById('sandbox-duplicate-btn');
const sandboxFormatBtn = document.getElementById('sandbox-format-btn');

if (sandboxUndoBtn) sandboxUndoBtn.addEventListener('click', () => { undoSandbox(); if (sandboxCodeEditor) sandboxCodeEditor.focus(); });
if (sandboxRedoBtn) sandboxRedoBtn.addEventListener('click', () => { redoSandbox(); if (sandboxCodeEditor) sandboxCodeEditor.focus(); });
if (sandboxCommentBtn) sandboxCommentBtn.addEventListener('click', () => { toggleSandboxComment(); if (sandboxCodeEditor) sandboxCodeEditor.focus(); });
if (sandboxDuplicateBtn) sandboxDuplicateBtn.addEventListener('click', () => { duplicateSandboxLine(false); if (sandboxCodeEditor) sandboxCodeEditor.focus(); });
if (sandboxFormatBtn) sandboxFormatBtn.addEventListener('click', () => { formatSandboxCode(); if (sandboxCodeEditor) sandboxCodeEditor.focus(); });

if (sandboxCodeEditor) {
    // كود بايثون الافتراضي لقناة شفرة
    const DEFAULT_SHIFRA_CODE = '# مرحباً بك في محرّر بايثون\nprint("Hello shifra_channel")';
    
    // استعادة الكود المحفوظ مسبقاً إذا وجد، وإلا وضع الكود الافتراضي
    try {
        const savedVal = localStorage.getItem('shefra_sandbox_code');
        if (savedVal && savedVal.trim() && savedVal.includes('shifra_channel')) {
            sandboxCodeEditor.value = savedVal;
        } else {
            sandboxCodeEditor.value = DEFAULT_SHIFRA_CODE;
            localStorage.setItem('shefra_sandbox_code', DEFAULT_SHIFRA_CODE);
        }
    } catch (_) {
        sandboxCodeEditor.value = DEFAULT_SHIFRA_CODE;
    }

    saveSandboxHistory();
    
    sandboxCodeEditor.addEventListener('input', () => {
        saveSandboxHistory();
        updateSandboxHighlight();
    });
    
    sandboxCodeEditor.addEventListener('scroll', () => {
        if (sandboxPre) {
            sandboxPre.scrollTop = sandboxCodeEditor.scrollTop;
            sandboxPre.scrollLeft = sandboxCodeEditor.scrollLeft;
        }
        if (sandboxLineNumbers) {
            sandboxLineNumbers.scrollTop = sandboxCodeEditor.scrollTop;
        }
    });

    sandboxCodeEditor.addEventListener('click', updateCursorStatus);
    sandboxCodeEditor.addEventListener('keyup', updateCursorStatus);
    
    // منظومة اختصارات وميزات المحرر الذكي الكاملة (مبنية وفق معايير VS Code وتعمل مع كافة لغات لوحة المفاتيح)
    sandboxCodeEditor.addEventListener('keydown', (e) => {
        const val = sandboxCodeEditor.value;
        const start = sandboxCodeEditor.selectionStart;
        const end = sandboxCodeEditor.selectionEnd;
        const isCtrlOrCmd = e.ctrlKey || e.metaKey;
        const key = e.key;
        const code = e.code;

        // 1. تهميش / إلغاء تهميش الكود: Ctrl + / (يدعم مفتاح / و مفتاح ظ ومفتاح Numpad مع Shift أو بدونه)
        const isSlashKey = (e.keyCode === 191 || e.which === 191 || code === 'Slash' || code === 'NumpadDivide' || key === '/' || key === 'ظ' || key === '؟' || key === '÷');
        if (isCtrlOrCmd && !e.altKey && isSlashKey) {
            e.preventDefault();
            e.stopPropagation();
            toggleSandboxComment();
            return;
        }

        // 2. تشغيل الكود فوراً: Ctrl + Enter
        if (isCtrlOrCmd && (key === 'Enter' || code === 'Enter' || code === 'NumpadEnter')) {
            e.preventDefault();
            e.stopPropagation();
            if (sandboxRunBtn) sandboxRunBtn.click();
            showEditorToast('⚡ جاري تشغيل الكود... [Ctrl + Enter]', 'fa-play');
            return;
        }

        // 3. حفظ الكود محلياً: Ctrl + S
        if (isCtrlOrCmd && !e.shiftKey && !e.altKey && (code === 'KeyS' || key === 's' || key === 'S' || key === 'س')) {
            e.preventDefault();
            e.stopPropagation();
            localStorage.setItem('shefra_sandbox_code', val);
            showEditorToast('💾 تم حفظ الكود محلياً بنجاح! [Ctrl + S]');
            return;
        }

        // 4. البحث والاستبدال: Ctrl + F
        if (isCtrlOrCmd && !e.shiftKey && !e.altKey && (code === 'KeyF' || key === 'f' || key === 'F' || key === 'ب')) {
            e.preventDefault();
            e.stopPropagation();
            openFindWidget();
            return;
        }

        // 5. تنسيق وترتيب الكود: Shift + Alt + F
        if (e.shiftKey && e.altKey && (code === 'KeyF' || key === 'f' || key === 'F' || key === 'ب')) {
            e.preventDefault();
            e.stopPropagation();
            formatSandboxCode();
            return;
        }

        // 6. فتح دليل الاختصارات والأوامر: F1
        if (key === 'F1') {
            e.preventDefault();
            e.stopPropagation();
            if (sandboxShortcutsBtn) sandboxShortcutsBtn.click();
            return;
        }

        // 7. الانتقال إلى سطر معين: Ctrl + G
        if (isCtrlOrCmd && !e.shiftKey && !e.altKey && (code === 'KeyG' || key === 'g' || key === 'G' || key === 'ل')) {
            e.preventDefault();
            e.stopPropagation();
            const targetLine = prompt('أدخل رقم السطر الذي تريد الانتقال إليه:');
            if (targetLine && !isNaN(targetLine)) {
                goToLine(parseInt(targetLine, 10));
            }
            return;
        }

        // 8. التراجع والتقدم: Ctrl + Z و Ctrl + Y / Ctrl + Shift + Z (يدعم اللغتين الإنجليزية والعربية)
        const isZKey = (code === 'KeyZ' || key === 'z' || key === 'Z' || key === 'ئ');
        const isYKey = (code === 'KeyY' || key === 'y' || key === 'Y' || key === 'غ');
        if (isCtrlOrCmd && !e.shiftKey && isZKey) {
            e.preventDefault();
            e.stopPropagation();
            undoSandbox();
            return;
        }
        if (isCtrlOrCmd && (isYKey || (e.shiftKey && isZKey))) {
            e.preventDefault();
            e.stopPropagation();
            redoSandbox();
            return;
        }

        // 9. تكرار السطر أو التحديد: Shift + Alt + Down/Up أو Alt + Shift + Down/Up أو Ctrl + D
        const isDuplicateKey = (code === 'KeyD' || key === 'd' || key === 'D' || key === 'ي');
        const hasAltAndShift = (e.altKey && e.shiftKey);
        const isDownArrow = (code === 'ArrowDown' || key === 'ArrowDown' || key === 'Down');
        const isUpArrow = (code === 'ArrowUp' || key === 'ArrowUp' || key === 'Up');

        if ((isCtrlOrCmd && isDuplicateKey) || (hasAltAndShift && (isDownArrow || isUpArrow))) {
            e.preventDefault();
            e.stopPropagation();
            const isUp = isUpArrow;
            duplicateSandboxLine(isUp);
            return;
        }

        // 10. تحريك السطر الحالي لأعلى ولأسفل: Alt + ArrowUp / Alt + ArrowDown
        if (e.altKey && !e.shiftKey && !isCtrlOrCmd && (code === 'ArrowUp' || code === 'ArrowDown' || key === 'ArrowUp' || key === 'ArrowDown')) {
            e.preventDefault();
            e.stopPropagation();
            const isUp = (code === 'ArrowUp' || key === 'ArrowUp');
            const lineStart = val.lastIndexOf('\n', start - 1) + 1;
            const lineEnd = val.indexOf('\n', end);
            const effectiveEnd = lineEnd === -1 ? val.length : lineEnd;
            const currentBlock = val.substring(lineStart, effectiveEnd);

            if (isUp) {
                if (lineStart === 0) return;
                const prevLineStart = val.lastIndexOf('\n', lineStart - 2) + 1;
                const prevLine = val.substring(prevLineStart, lineStart - 1);
                sandboxCodeEditor.value = val.substring(0, prevLineStart) + currentBlock + '\n' + prevLine + val.substring(effectiveEnd);
                const diff = (lineStart - prevLineStart);
                sandboxCodeEditor.selectionStart = start - diff;
                sandboxCodeEditor.selectionEnd = end - diff;
            } else {
                if (effectiveEnd >= val.length) return;
                const nextLineEnd = val.indexOf('\n', effectiveEnd + 1);
                const effectiveNextEnd = nextLineEnd === -1 ? val.length : nextLineEnd;
                const nextLine = val.substring(effectiveEnd + 1, effectiveNextEnd);
                sandboxCodeEditor.value = val.substring(0, lineStart) + nextLine + '\n' + currentBlock + val.substring(effectiveNextEnd);
                const diff = nextLine.length + 1;
                sandboxCodeEditor.selectionStart = start + diff;
                sandboxCodeEditor.selectionEnd = end + diff;
            }
            saveSandboxHistory();
            updateSandboxHighlight();
            return;
        }

        // 11. حذف السطر بالكامل: Ctrl + Shift + K
        if (isCtrlOrCmd && e.shiftKey && (code === 'KeyK' || key === 'k' || key === 'K' || key === 'ن')) {
            e.preventDefault();
            e.stopPropagation();
            const lineStart = val.lastIndexOf('\n', start - 1) + 1;
            let lineEnd = val.indexOf('\n', end);
            let effectiveEnd = lineEnd === -1 ? val.length : lineEnd + 1;
            if (lineEnd === -1 && lineStart > 0) {
                sandboxCodeEditor.value = val.substring(0, lineStart - 1);
                sandboxCodeEditor.selectionStart = sandboxCodeEditor.selectionEnd = Math.max(0, lineStart - 1);
            } else {
                sandboxCodeEditor.value = val.substring(0, lineStart) + val.substring(effectiveEnd);
                sandboxCodeEditor.selectionStart = sandboxCodeEditor.selectionEnd = lineStart;
            }
            saveSandboxHistory(true);
            updateSandboxHighlight();
            showEditorToast('تم حذف السطر [Ctrl + Shift + K]', 'fa-trash-can');
            return;
        }

        // 12. مفتاح Enter: مسافة بادئة ذكية تلقائية وكسر الأقواس
        if (key === 'Enter') {
            e.preventDefault();
            
            const prevChar = start > 0 ? val.charAt(start - 1) : '';
            const nextChar = val.charAt(start);
            const isPairSplit = (prevChar === '{' && nextChar === '}') ||
                                (prevChar === '(' && nextChar === ')') ||
                                (prevChar === '[' && nextChar === ']');

            const lastNewline = val.lastIndexOf('\n', start - 1);
            const lineStart = lastNewline === -1 ? 0 : lastNewline + 1;
            const currentLine = val.substring(lineStart, start);
            const match = currentLine.match(/^\s*/);
            let indent = match ? match[0] : '';

            if (isPairSplit) {
                const insertText = '\n' + indent + '    \n' + indent;
                sandboxCodeEditor.value = val.substring(0, start) + insertText + val.substring(end);
                sandboxCodeEditor.selectionStart = sandboxCodeEditor.selectionEnd = start + 1 + indent.length + 4;
            } else {
                const trimmed = currentLine.trim();
                if (trimmed.endsWith(':')) {
                    indent += '    ';
                }
                const insertText = '\n' + indent;
                sandboxCodeEditor.value = val.substring(0, start) + insertText + val.substring(end);
                sandboxCodeEditor.selectionStart = sandboxCodeEditor.selectionEnd = start + insertText.length;
            }
            saveSandboxHistory();
            updateSandboxHighlight();
            return;
        }

        // 13. مفتاح Tab: إضافة 4 مسافات مسافة بادئة
        if (key === 'Tab' && !e.shiftKey) {
            e.preventDefault();
            if (start === end) {
                sandboxCodeEditor.value = val.substring(0, start) + '    ' + val.substring(end);
                sandboxCodeEditor.selectionStart = sandboxCodeEditor.selectionEnd = start + 4;
            } else {
                const lineStart = val.lastIndexOf('\n', start - 1) + 1;
                const lineEnd = val.indexOf('\n', end);
                const effectiveEnd = lineEnd === -1 ? val.length : lineEnd;
                const lines = val.substring(lineStart, effectiveEnd).split('\n');
                const indented = lines.map(l => '    ' + l).join('\n');
                sandboxCodeEditor.value = val.substring(0, lineStart) + indented + val.substring(effectiveEnd);
                sandboxCodeEditor.selectionStart = lineStart;
                sandboxCodeEditor.selectionEnd = lineStart + indented.length;
            }
            saveSandboxHistory();
            updateSandboxHighlight();
            return;
        }

        // 14. مفتاح Shift + Tab: تقليص المسافة البادئة 4 مسافات
        if (key === 'Tab' && e.shiftKey) {
            e.preventDefault();
            const lineStart = val.lastIndexOf('\n', start - 1) + 1;
            const lineEnd = val.indexOf('\n', end);
            const effectiveEnd = lineEnd === -1 ? val.length : lineEnd;
            const lines = val.substring(lineStart, effectiveEnd).split('\n');
            const unindented = lines.map(l => l.replace(/^ {1,4}/, '')).join('\n');
            sandboxCodeEditor.value = val.substring(0, lineStart) + unindented + val.substring(effectiveEnd);
            sandboxCodeEditor.selectionStart = lineStart;
            sandboxCodeEditor.selectionEnd = lineStart + unindented.length;
            saveSandboxHistory();
            updateSandboxHighlight();
            return;
        }

        // 15. مفتاح Backspace: حذف ذكي لزوج الأقواس أو علامات التنصيص معاً أو 4 مسافات
        if (key === 'Backspace' && start === end && start > 0) {
            const prev = val.charAt(start - 1);
            const next = val.charAt(start);
            if ((prev === '"' && next === '"') ||
                (prev === "'" && next === "'") ||
                (prev === '(' && next === ')') ||
                (prev === '[' && next === ']') ||
                (prev === '{' && next === '}')) {
                e.preventDefault();
                sandboxCodeEditor.value = val.substring(0, start - 1) + val.substring(start + 1);
                sandboxCodeEditor.selectionStart = sandboxCodeEditor.selectionEnd = start - 1;
                saveSandboxHistory();
                updateSandboxHighlight();
                return;
            }

            if (start >= 4) {
                const lastNewline = val.lastIndexOf('\n', start - 1);
                const col = start - (lastNewline === -1 ? 0 : lastNewline + 1);
                const precedingFour = val.substring(start - 4, start);
                if (precedingFour === '    ' && (col % 4 === 0)) {
                    e.preventDefault();
                    sandboxCodeEditor.value = val.substring(0, start - 4) + val.substring(end);
                    sandboxCodeEditor.selectionStart = sandboxCodeEditor.selectionEnd = start - 4;
                    saveSandboxHistory();
                    updateSandboxHighlight();
                    return;
                }
            }
        }

        // 16. إغلاق وتخطي وتغليف تلقائي للأقواس وعلامات التنصيص
        const openPairs = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'" };
        const closeChars = [')', ']', '}', '"', "'"];

        if (closeChars.includes(key) && start === end && val.charAt(start) === key) {
            e.preventDefault();
            e.stopPropagation();
            sandboxCodeEditor.setSelectionRange(start + 1, start + 1);
            return;
        }

        if (openPairs[key]) {
            e.preventDefault();
            e.stopPropagation();
            const closeChar = openPairs[key];
            if (start !== end) {
                const selectedText = val.substring(start, end);
                sandboxCodeEditor.value = val.substring(0, start) + key + selectedText + closeChar + val.substring(end);
                sandboxCodeEditor.setSelectionRange(start + 1, end + 1);
            } else {
                sandboxCodeEditor.value = val.substring(0, start) + key + closeChar + val.substring(end);
                sandboxCodeEditor.setSelectionRange(start + 1, start + 1);
            }
            saveSandboxHistory(true);
            updateSandboxHighlight();
            return;
        }
    });

    // الاستماع العام للاختصارات على مستوى النافذة (Global Window Listener) لتعمل الاختصارات من أي موضع
    window.addEventListener('keydown', (e) => {
        if (sandboxModal && sandboxModal.classList.contains('show')) {
            const insideCM = !!(window.sandboxCM && window.sandboxCM.getWrapperElement().contains(e.target));

            // معالجة زر Esc دائماً (خروج من ملء الشاشة أو إغلاق شريط البحث أو نافذة الاختصارات)
            if (e.key === 'Escape') {
                const gridEl = document.getElementById('sandbox-grid');
                const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
                if (fsEl || (gridEl && gridEl.classList.contains('sandbox-pseudo-fullscreen'))) {
                    e.preventDefault();
                    exitSandboxFullscreen();
                    return;
                }
                if (sandboxShortcutsModal && sandboxShortcutsModal.classList.contains('show')) {
                    sandboxShortcutsModal.classList.remove('show');
                    return;
                }
                if (sandboxFindWidget && !sandboxFindWidget.classList.contains('hidden')) {
                    closeFindWidget();
                    return;
                }
            }

            // إذا كان التركيز داخل المحرر نفسه (CodeMirror أو Textarea)، نتركه يعالج الحدث لمنع التكرار المضاعف
            if (e.target === sandboxCodeEditor || insideCM) return;

            const isCtrlOrCmd = e.ctrlKey || e.metaKey;
            const key = e.key;
            const code = e.code;

            // تشغيل الكود: Ctrl + Enter
            if (isCtrlOrCmd && (key === 'Enter' || code === 'Enter' || code === 'NumpadEnter')) {
                e.preventDefault();
                if (sandboxRunBtn) sandboxRunBtn.click();
                showEditorToast('⚡ جاري تشغيل الكود... [Ctrl + Enter]', 'fa-play');
                return;
            }

            // حفظ الكود: Ctrl + S
            if (isCtrlOrCmd && !e.shiftKey && !e.altKey && (code === 'KeyS' || key === 's' || key === 'S' || key === 'س')) {
                e.preventDefault();
                localStorage.setItem('shefra_sandbox_code', sandboxCodeEditor.value);
                showEditorToast('💾 تم حفظ الكود محلياً بنجاح [Ctrl + S]');
                return;
            }

            // البحث: Ctrl + F
            if (isCtrlOrCmd && !e.shiftKey && !e.altKey && (code === 'KeyF' || key === 'f' || key === 'F' || key === 'ب')) {
                e.preventDefault();
                openFindWidget();
                return;
            }

            // التنسيق: Shift + Alt + F
            if (e.shiftKey && e.altKey && (code === 'KeyF' || key === 'f' || key === 'F' || key === 'ب')) {
                e.preventDefault();
                formatSandboxCode();
                return;
            }

            // تهميش / إلغاء التهميش: Ctrl + / (ويدعم لوحة المفاتيح العربية والإنجليزية)
            const isSlashKey = (e.keyCode === 191 || e.which === 191 || code === 'Slash' || code === 'NumpadDivide' || key === '/' || key === 'ظ' || key === '؟' || key === '÷');
            if (isCtrlOrCmd && !e.altKey && isSlashKey) {
                e.preventDefault();
                toggleSandboxComment();
                return;
            }

            // تكرار السطر: Shift + Alt + Down/Up أو Alt + Shift + Down/Up أو Ctrl + D
            const isDuplicateKey = (code === 'KeyD' || key === 'd' || key === 'D' || key === 'ي');
            const hasAltAndShift = (e.altKey && e.shiftKey);
            const isDownArrow = (code === 'ArrowDown' || key === 'ArrowDown' || key === 'Down');
            const isUpArrow = (code === 'ArrowUp' || key === 'ArrowUp' || key === 'Up');

            if ((isCtrlOrCmd && isDuplicateKey) || (hasAltAndShift && (isDownArrow || isUpArrow))) {
                e.preventDefault();
                const isUp = isUpArrow;
                duplicateSandboxLine(isUp);
                return;
            }

            // التراجع والتقدم: Ctrl + Z / Ctrl + Y
            const isZKey = (code === 'KeyZ' || key === 'z' || key === 'Z' || key === 'ئ');
            const isYKey = (code === 'KeyY' || key === 'y' || key === 'Y' || key === 'غ');
            if (isCtrlOrCmd && !e.shiftKey && isZKey && e.target !== sandboxCodeEditor) {
                e.preventDefault();
                undoSandbox();
                return;
            }
            if (isCtrlOrCmd && (isYKey || (e.shiftKey && isZKey)) && e.target !== sandboxCodeEditor) {
                e.preventDefault();
                redoSandbox();
                return;
            }

            // دليل الاختصارات: F1
            if (key === 'F1') {
                e.preventDefault();
                if (sandboxShortcutsModal) sandboxShortcutsModal.classList.toggle('show');
                return;
            }

            // إغلاق بـ Esc
            if (key === 'Escape') {
                if (sandboxShortcutsModal && sandboxShortcutsModal.classList.contains('show')) {
                    sandboxShortcutsModal.classList.remove('show');
                    return;
                }
                if (sandboxFindWidget && !sandboxFindWidget.classList.contains('hidden')) {
                    closeFindWidget();
                    return;
                }
            }
        }
    });
}

// قاموس التوثيق السريع للدوال والميثودات والكلمات المفتاحية بلغة بايثون مع شرح وظيفتها بالعربية
const PYTHON_DOCS = {
    // الدوال المدمجة الأساسية والشائعة (Built-in Functions & Types)
    'print': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'print(*objects, sep=" ", end="\\n")', desc: 'طباعة النصوص والقيم والمتغيرات إلى شاشة المخرجات (الكونسول).' },
    'input': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'input(prompt="") -> str', desc: 'استقبال مدخلات نصية تفاعلية من المستخدم عبر لوحة المفاتيح أثناء التشغيل.' },
    'len': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'len(s) -> int', desc: 'إرجاع عدد العناصر في القائمة أو النص أو القاموس أو الصف.' },
    'range': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'range(start, stop[, step])', desc: 'توليد تسلسل عددي؛ تُستخدم بكثرة مع حلقات التكرار for.' },
    'type': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'type(object) -> type', desc: 'معرفة وإرجاع نوع البيانات الخاص بالكائن أو المتغير.' },
    'int': { kind: 'class', type: 'دالة تحويل (Type Casting)', sig: 'int(x=0, base=10) -> int', desc: 'تحويل القيمة أو النص إلى عدد صحيح.' },
    'float': { kind: 'class', type: 'دالة تحويل (Type Casting)', sig: 'float(x=0.0) -> float', desc: 'تحويل القيمة أو النص إلى عدد عشري.' },
    'str': { kind: 'class', type: 'دالة تحويل (Type Casting)', sig: 'str(object="") -> str', desc: 'تحويل أي قيمة أو رقم إلى سلسلة نصية (String).' },
    'bool': { kind: 'class', type: 'دالة تحويل (Type Casting)', sig: 'bool(x=False) -> bool', desc: 'إرجاع القيمة المنطقية (True أو False).' },
    'list': { kind: 'class', type: 'دالة منشئ (Constructor)', sig: 'list(iterable=()) -> list', desc: 'إنشاء قائمة جديدة قابلة للتعديل أو تحويل عنصر تكراري إلى قائمة.' },
    'dict': { kind: 'class', type: 'دالة منشئ (Constructor)', sig: 'dict(**kwargs) -> dict', desc: 'إنشاء قاموس لتخزين البيانات بصيغة مفتاح وقيمة (Key: Value).' },
    'set': { kind: 'class', type: 'دالة منشئ (Constructor)', sig: 'set(iterable=()) -> set', desc: 'إنشاء مجموعة من العناصر الفريدة بدون تكرار وبدون ترتيب.' },
    'tuple': { kind: 'class', type: 'دالة منشئ (Constructor)', sig: 'tuple(iterable=()) -> tuple', desc: 'إنشاء صف مرتب وغير قابل للتعديل (Immutable).' },
    'frozenset': { kind: 'class', type: 'دالة منشئ (Constructor)', sig: 'frozenset(iterable=()) -> frozenset', desc: 'إنشاء مجموعة غير قابلة للتعديل (تصلح كمفتاح في القاموس).' },
    'bytes': { kind: 'class', type: 'دالة منشئ (Constructor)', sig: 'bytes(source=0) -> bytes', desc: 'إنشاء تسلسل بايتات غير قابل للتعديل.' },
    'bytearray': { kind: 'class', type: 'دالة منشئ (Constructor)', sig: 'bytearray(source=0) -> bytearray', desc: 'إنشاء مصفوفة بايتات قابلة للتعديل.' },
    'complex': { kind: 'class', type: 'دالة منشئ (Constructor)', sig: 'complex(real=0, imag=0) -> complex', desc: 'إنشاء عدد مركب من جزء حقيقي وتخيلي.' },
    'sum': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'sum(iterable, start=0) -> number', desc: 'حساب وإرجاع مجموع كافة الأرقام في القائمة أو الصف.' },
    'max': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'max(iterable, *[, key, default])', desc: 'إرجاع أكبر قيمة من بين العناصر المعطاة.' },
    'min': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'min(iterable, *[, key, default])', desc: 'إرجاع أصغر قيمة من بين العناصر المعطاة.' },
    'abs': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'abs(x) -> number', desc: 'إرجاع القيمة المطلقة (الموجبة دائماً) للعدد.' },
    'round': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'round(number, ndigits=None) -> number', desc: 'تقريب الرقم العشري إلى أقرب عدد صحيح أو بعدد خانات محددة.' },
    'pow': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'pow(base, exp[, mod]) -> number', desc: 'رفع العدد base إلى الأس exp (مع باقي قسمة اختياري).' },
    'divmod': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'divmod(a, b) -> (a // b, a % b)', desc: 'إرجاع صف يحتوي على ناتج القسمة الصحيحة وباقي القسمة معاً.' },
    'all': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'all(iterable) -> bool', desc: 'ترجع True إذا كانت جميع عناصر المجموعة صحيحة (أو كانت فارغة).' },
    'any': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'any(iterable) -> bool', desc: 'ترجع True إذا كان عنصر واحد على الأقل صحيحاً.' },
    'sorted': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'sorted(iterable, key=None, reverse=False) -> list', desc: 'إرجاع قائمة جديدة مرتبة تصاعدياً أو تنازلياً من العناصر.' },
    'reversed': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'reversed(seq) -> iterator', desc: 'إرجاع مكرر يعكس ترتيب عناصر التسلسل دون تعديل الأصل.' },
    'enumerate': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'enumerate(iterable, start=0)', desc: 'إرجاع فهرس العنصر وقيمته معاً أثناء التكرار داخل الحلقات.' },
    'zip': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'zip(*iterables)', desc: 'دمج عناصر من قوائم مختلفة في أزواج متطابقة.' },
    'map': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'map(function, iterable, ...)', desc: 'تطبيق دالة معينة على كل عنصر من عناصر المصفوفة.' },
    'filter': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'filter(function, iterable)', desc: 'تصفية واستخراج العناصر التي تحقق شرطاً معيناً.' },
    'iter': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'iter(object) -> iterator', desc: 'إنشاء كائن مكرر (Iterator) للمرور على العناصر بالتتابع.' },
    'next': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'next(iterator[, default])', desc: 'جلب العنصر التالي من المكرر (Iterator).' },
    'slice': { kind: 'class', type: 'دالة مدمجة (Built-in)', sig: 'slice(start, stop[, step])', desc: 'إنشاء كائن تقطيع (Slice) لتحديد نطاق من الفهارس.' },
    'chr': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'chr(i) -> str', desc: 'تحويل رمز Unicode الرقمي إلى الحرف المقابل له.' },
    'ord': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'ord(c) -> int', desc: 'إرجاع الرقم المقابل للحرف في جدول Unicode.' },
    'bin': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'bin(x) -> str', desc: 'تحويل العدد الصحيح إلى تمثيل ثنائي (0b...).' },
    'hex': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'hex(x) -> str', desc: 'تحويل العدد الصحيح إلى نظام سداسي عشر (0x...).' },
    'oct': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'oct(x) -> str', desc: 'تحويل العدد الصحيح إلى نظام ثماني (0o...).' },
    'repr': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'repr(object) -> str', desc: 'إرجاع تمثيل نصي برمجي رسمي للكائن.' },
    'ascii': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'ascii(object) -> str', desc: 'إرجاع تمثيل نصي للكائن مع ترميز المحارف غير الإنجليزية.' },
    'id': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'id(object) -> int', desc: 'إرجاع المعرّف الفريد للكائن في الذاكرة.' },
    'hash': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'hash(object) -> int', desc: 'حساب قيمة التجزئة (Hash) للكائن إذا كان غير قابل للتعديل.' },
    'isinstance': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'isinstance(obj, class_or_tuple) -> bool', desc: 'التحقق مما إذا كان الكائن ينتمي إلى نوع بيانات معين.' },
    'issubclass': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'issubclass(cls, classinfo) -> bool', desc: 'التحقق مما إذا كان الصنف يرث من صنف آخر.' },
    'callable': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'callable(object) -> bool', desc: 'التحقق مما إذا كان الكائن قابلاً للاستدعاء كدالة.' },
    'dir': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'dir([object]) -> list', desc: 'عرض قائمة بجميع الميثودات والخصائص المتاحة للكائن.' },
    'help': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'help([object])', desc: 'عرض التوثيق الإرشادي للدالة أو الكائن.' },
    'getattr': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'getattr(object, name[, default])', desc: 'جلب قيمة خاصية من الكائن بالاسم النصي.' },
    'setattr': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'setattr(object, name, value)', desc: 'تعيين قيمة خاصية داخل الكائن بالاسم النصي.' },
    'hasattr': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'hasattr(object, name) -> bool', desc: 'التحقق مما إذا كان الكائن يمتلك خاصية بالاسم المحدد.' },
    'delattr': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'delattr(object, name)', desc: 'حذف خاصية من الكائن بالاسم النصي.' },
    'vars': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'vars([object]) -> dict', desc: 'إرجاع قاموس __dict__ الذي يحتوي على خصائص الكائن.' },
    'globals': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'globals() -> dict', desc: 'إرجاع قاموس يضم كافة المتغيرات العامة في النطاق الحالي.' },
    'locals': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'locals() -> dict', desc: 'إرجاع قاموس يضم كافة المتغيرات المحلية الحالية.' },
    'eval': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'eval(expression)', desc: 'تقييم وتنفيذ تعبير بايثون مكتوب كنص وإرجاع النتيجة.' },
    'exec': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'exec(object)', desc: 'تنفيذ كود بايثون ديناميكي مكتوب كنص.' },
    'open': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'open(file, mode="r", encoding=None)', desc: 'فتح ملف للقراءة ("r") أو الكتابة ("w") أو الإضافة ("a").' },
    'super': { kind: 'function', type: 'دالة مدمجة (Built-in)', sig: 'super()', desc: 'استدعاء ميثودات الصنف الأب (Parent Class) داخل الوراثة.' },
    'property': { kind: 'class', type: 'دالة مدمجة (Built-in)', sig: 'property(fget=None, fset=None)', desc: 'تعريف خاصية مُدارة داخل الصنف (Class).' },
    'staticmethod': { kind: 'class', type: 'دالة مدمجة (Built-in)', sig: 'staticmethod(function)', desc: 'تحويل ميثود داخل الصنف إلى ميثود ثابت لا يستقبل self.' },
    'classmethod': { kind: 'class', type: 'دالة مدمجة (Built-in)', sig: 'classmethod(function)', desc: 'تحويل ميثود إلى ميثود تابع للصنف نفسه يستقبل cls.' },
    'object': { kind: 'class', type: 'كائن أساسي (Base Class)', sig: 'object()', desc: 'الصنف الأساسي الذي ترث منه جميع الكائنات في بايثون.' },

    // الكلمات المفتاحية والثوابت
    'True': { kind: 'keyword', type: 'ثابت منطقي (bool)', sig: 'True', desc: 'القيمة المنطقية الصحيحة.' },
    'False': { kind: 'keyword', type: 'ثابت منطقي (bool)', sig: 'False', desc: 'القيمة المنطقية الخاطئة.' },
    'None': { kind: 'keyword', type: 'قيمة فارغة (NoneType)', sig: 'None', desc: 'يمثل غياب القيمة أو العدم في بايثون.' },
    'def': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'def name(params):', desc: 'تعريف دالة جديدة في بايثون.' },
    'class': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'class Name:', desc: 'تعريف صنف (Class) جديد للبرمجة الكائنية.' },
    'return': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'return value', desc: 'إنهاء الدالة وإرجاع قيمة للمستدعي.' },
    'if': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'if condition:', desc: 'تنفيذ كتلة برمجية عند تحقق الشرط.' },
    'elif': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'elif condition:', desc: 'شرط بديل يُفحص إذا لم يتحقق الشرط السابق.' },
    'else': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'else:', desc: 'كتلة تُنفذ إذا لم يتحقق أي من الشروط السابقة.' },
    'for': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'for item in iterable:', desc: 'حلقة تكرار تمر على كل عنصر في القائمة أو التسلسل.' },
    'while': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'while condition:', desc: 'حلقة تكرار تستمر ما دام الشرط صحيحاً.' },
    'break': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'break', desc: 'إيقاف حلقة التكرار والخروج منها فوراً.' },
    'continue': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'continue', desc: 'تخطي الدورة الحالية والانتقال للدورة التالية في الحلقة.' },
    'pass': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'pass', desc: 'عملية فارغة تُستخدم كعنصر نائب في الكتل الفارغة.' },
    'try': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'try:', desc: 'تجربة تنفيذ كود قد ينتج عنه خطأ لالتقاطه.' },
    'except': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'except Exception as e:', desc: 'معالجة الخطأ في حال حدوثه داخل كتلة try.' },
    'finally': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'finally:', desc: 'كتلة تُنفذ دائماً سواء حدث خطأ أم لا.' },
    'raise': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'raise Exception("msg")', desc: 'إطلاق استثناء (خطأ) يدوياً في الكود.' },
    'with': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'with expr as var:', desc: 'إدارة الموارد (مثل الملفات) وإغلاقها تلقائياً.' },
    'lambda': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'lambda args: expr', desc: 'إنشاء دالة صغيرة مجهولة الاسم في سطر واحد.' },
    'import': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'import module', desc: 'استيراد مكتبة أو وحدة برمجية لاستخدام دوالها.' },
    'from': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'from module import item', desc: 'استيراد دالة أو عنصر محدد من مكتبة معينة.' },
    'as': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'import module as alias', desc: 'إعطاء اسم مختصر للمكتبة أو المتغير المستورد.' },
    'in': { kind: 'keyword', type: 'معامل عضوية', sig: 'x in seq', desc: 'التحقق من وجود عنصر داخل قائمة أو نص أو قاموس.' },
    'is': { kind: 'keyword', type: 'معامل هوية', sig: 'a is b', desc: 'التحقق من أن المتغيرين يشيران لنفس الكائن في الذاكرة.' },
    'not': { kind: 'keyword', type: 'معامل منطقي', sig: 'not condition', desc: 'عكس القيمة المنطقية للشرط.' },
    'and': { kind: 'keyword', type: 'معامل منطقي', sig: 'a and b', desc: 'تتحقق إذا كان كلا الشرطين صحيحاً.' },
    'or': { kind: 'keyword', type: 'معامل منطقي', sig: 'a or b', desc: 'تتحقق إذا كان أحد الشرطين صحيحاً على الأقل.' },
    'yield': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'yield value', desc: 'إرجاع قيمة من دالة مولد (Generator) مع حفظ حالتها.' },
    'del': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'del obj', desc: 'حذف متغير أو عنصر من القائمة أو القاموس.' },
    'global': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'global var', desc: 'الإشارة إلى متغير عام لتعديله من داخل دالة.' },
    'nonlocal': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'nonlocal var', desc: 'الإشارة إلى متغير في النطاق الخارجي للدالة المتداخلة.' },
    'assert': { kind: 'keyword', type: 'كلمة مفتاحية', sig: 'assert cond, msg', desc: 'التأكد من صحة شرط وإثارة AssertionError عند فشله.' },

    // استثناءات شائعة
    'Exception': { kind: 'class', type: 'استثناء (Exception)', sig: 'Exception(*args)', desc: 'الصنف الأساسي لكافة الأخطاء والاستثناءات الشائعة.' },
    'ValueError': { kind: 'class', type: 'استثناء (Exception)', sig: 'ValueError(*args)', desc: 'خطأ ينتج عند تمرير قيمة غير صالحة رغم صحة نوعها.' },
    'TypeError': { kind: 'class', type: 'استثناء (Exception)', sig: 'TypeError(*args)', desc: 'خطأ ينتج عن عدم توافق نوع البيانات مع العملية.' },
    'KeyError': { kind: 'class', type: 'استثناء (Exception)', sig: 'KeyError(*args)', desc: 'خطأ يحدث عند البحث عن مفتاح غير موجود في القاموس.' },
    'IndexError': { kind: 'class', type: 'استثناء (Exception)', sig: 'IndexError(*args)', desc: 'خطأ يحدث عند طلب فهرس خارج حدود القائمة أو النص.' },
    'AttributeError': { kind: 'class', type: 'استثناء (Exception)', sig: 'AttributeError(*args)', desc: 'خطأ يحدث عند طلب ميثود أو خاصية غير موجودة في الكائن.' },
    'ZeroDivisionError': { kind: 'class', type: 'استثناء (Exception)', sig: 'ZeroDivisionError(*args)', desc: 'خطأ يحدث عند القسمة على صفر.' },
    'NameError': { kind: 'class', type: 'استثناء (Exception)', sig: 'NameError(*args)', desc: 'خطأ يحدث عند استخدام متغير أو دالة غير معرّفة.' }
};

// ميثودات وخصائص كل كائن في بايثون (لعرض الميثودات الخاصة بكل نوع فقط عند كتابة النقطة '.')
const PYTHON_TYPE_METHODS = {
    str: [
        { name: 'lower', kind: 'method', sig: 'str.lower() -> str', desc: 'تحويل كافة أحرف النص إلى أحرف صغيرة.', returns: 'str' },
        { name: 'upper', kind: 'method', sig: 'str.upper() -> str', desc: 'تحويل كافة أحرف النص إلى أحرف كبيرة.', returns: 'str' },
        { name: 'capitalize', kind: 'method', sig: 'str.capitalize() -> str', desc: 'تحويل الحرف الأول فقط إلى حرف كبير والباقي صغير.', returns: 'str' },
        { name: 'title', kind: 'method', sig: 'str.title() -> str', desc: 'تحويل الحرف الأول من كل كلمة إلى حرف كبير.', returns: 'str' },
        { name: 'swapcase', kind: 'method', sig: 'str.swapcase() -> str', desc: 'عكس حالة الأحرف (الكبير يصبح صغيراً والعكس).', returns: 'str' },
        { name: 'casefold', kind: 'method', sig: 'str.casefold() -> str', desc: 'تحويل النص لأحرف صغيرة بشكل شامل للمقارنة الدقيقة.', returns: 'str' },
        { name: 'strip', kind: 'method', sig: 'str.strip([chars]) -> str', desc: 'إزالة المسافات أو المحارف المحددة من البداية والنهاية.', returns: 'str' },
        { name: 'lstrip', kind: 'method', sig: 'str.lstrip([chars]) -> str', desc: 'إزالة المسافات أو المحارف من بداية النص (اليسار).', returns: 'str' },
        { name: 'rstrip', kind: 'method', sig: 'str.rstrip([chars]) -> str', desc: 'إزالة المسافات أو المحارف من نهاية النص (اليمين).', returns: 'str' },
        { name: 'split', kind: 'method', sig: 'str.split(sep=None, maxsplit=-1) -> list', desc: 'تقطيع النص إلى قائمة كلمات بناءً على الفاصل المحدد.', returns: 'list' },
        { name: 'rsplit', kind: 'method', sig: 'str.rsplit(sep=None, maxsplit=-1) -> list', desc: 'تقطيع النص إلى قائمة بدءاً من اليمين.', returns: 'list' },
        { name: 'splitlines', kind: 'method', sig: 'str.splitlines(keepends=False) -> list', desc: 'تقسيم النص متعدد الأسطر إلى قائمة أسطر.', returns: 'list' },
        { name: 'join', kind: 'method', sig: 'str.join(iterable) -> str', desc: 'دمج عناصر قائمة نصوص في نص واحد باستخدام هذا الفاصل.', returns: 'str' },
        { name: 'replace', kind: 'method', sig: 'str.replace(old, new[, count]) -> str', desc: 'استبدال نص قديم بنص جديد داخل السلسلة.', returns: 'str' },
        { name: 'find', kind: 'method', sig: 'str.find(sub[, start[, end]]) -> int', desc: 'البحث عن موقع نص فرعي (يرجع -1 إن لم يوجد).', returns: 'int' },
        { name: 'rfind', kind: 'method', sig: 'str.rfind(sub[, start[, end]]) -> int', desc: 'البحث عن آخر ظهور لنص فرعي (يرجع -1 إن لم يوجد).', returns: 'int' },
        { name: 'index', kind: 'method', sig: 'str.index(sub[, start[, end]]) -> int', desc: 'إرجاع فهرس أول ظهور لنص فرعي (يثير ValueError إن لم يوجد).', returns: 'int' },
        { name: 'rindex', kind: 'method', sig: 'str.rindex(sub[, start[, end]]) -> int', desc: 'إرجاع فهرس آخر ظهور لنص فرعي.', returns: 'int' },
        { name: 'count', kind: 'method', sig: 'str.count(sub[, start[, end]]) -> int', desc: 'حساب عدد مرات تكرار نص فرعي داخل النص.', returns: 'int' },
        { name: 'startswith', kind: 'method', sig: 'str.startswith(prefix) -> bool', desc: 'التحقق مما إذا كان النص يبدأ بالبادئة المحددة.', returns: 'bool' },
        { name: 'endswith', kind: 'method', sig: 'str.endswith(suffix) -> bool', desc: 'التحقق مما إذا كان النص ينتهي بالخاتمة المحددة.', returns: 'bool' },
        { name: 'isdigit', kind: 'method', sig: 'str.isdigit() -> bool', desc: 'التحقق من أن جميع محارف النص أرقام.', returns: 'bool' },
        { name: 'isalpha', kind: 'method', sig: 'str.isalpha() -> bool', desc: 'التحقق من أن جميع محارف النص حروف أبجدية فقط.', returns: 'bool' },
        { name: 'isalnum', kind: 'method', sig: 'str.isalnum() -> bool', desc: 'التحقق من أن النص يتكون من حروف وأرقام فقط.', returns: 'bool' },
        { name: 'isnumeric', kind: 'method', sig: 'str.isnumeric() -> bool', desc: 'التحقق من أن جميع محارف النص رقمية.', returns: 'bool' },
        { name: 'isdecimal', kind: 'method', sig: 'str.isdecimal() -> bool', desc: 'التحقق من أن جميع المحارف أرقام عشرية.', returns: 'bool' },
        { name: 'islower', kind: 'method', sig: 'str.islower() -> bool', desc: 'التحقق من أن جميع الحروف في النص صغيرة.', returns: 'bool' },
        { name: 'isupper', kind: 'method', sig: 'str.isupper() -> bool', desc: 'التحقق من أن جميع الحروف في النص كبيرة.', returns: 'bool' },
        { name: 'isspace', kind: 'method', sig: 'str.isspace() -> bool', desc: 'التحقق من أن النص يحتوي على مسافات بيضاء فقط.', returns: 'bool' },
        { name: 'istitle', kind: 'method', sig: 'str.istitle() -> bool', desc: 'التحقق من أن كل كلمة تبدأ بحرف كبير.', returns: 'bool' },
        { name: 'format', kind: 'method', sig: 'str.format(*args, **kwargs) -> str', desc: 'تنسيق النص وإدراج المتغيرات مكان الأقواس {}.', returns: 'str' },
        { name: 'center', kind: 'method', sig: 'str.center(width[, fillchar]) -> str', desc: 'توسيط النص ضمن عرض محدد مع ملء الجوانب.', returns: 'str' },
        { name: 'ljust', kind: 'method', sig: 'str.ljust(width[, fillchar]) -> str', desc: 'محاذاة النص لليسار ضمن عرض محدد.', returns: 'str' },
        { name: 'rjust', kind: 'method', sig: 'str.rjust(width[, fillchar]) -> str', desc: 'محاذاة النص لليمين ضمن عرض محدد.', returns: 'str' },
        { name: 'zfill', kind: 'method', sig: 'str.zfill(width) -> str', desc: 'ملء يسار النص بالأصفار حتى يصل للطول المطلوب.', returns: 'str' },
        { name: 'partition', kind: 'method', sig: 'str.partition(sep) -> tuple', desc: 'تقسيم النص إلى 3 أجزاء (قبل الفاصل، الفاصل، بعده).', returns: 'tuple' },
        { name: 'rpartition', kind: 'method', sig: 'str.rpartition(sep) -> tuple', desc: 'تقسيم النص إلى 3 أجزاء عند آخر ظهور للفاصل.', returns: 'tuple' },
        { name: 'removeprefix', kind: 'method', sig: 'str.removeprefix(prefix) -> str', desc: 'حذف البادئة المحددة من بداية النص إن وُجدت.', returns: 'str' },
        { name: 'removesuffix', kind: 'method', sig: 'str.removesuffix(suffix) -> str', desc: 'حذف اللاحقة المحددة من نهاية النص إن وُجدت.', returns: 'str' },
        { name: 'encode', kind: 'method', sig: 'str.encode(encoding="utf-8") -> bytes', desc: 'تحويل النص إلى بايتات حسب الترميز المطلوب.', returns: 'bytes' }
    ],
    list: [
        { name: 'append', kind: 'method', sig: 'list.append(x)', desc: 'إضافة عنصر واحد إلى نهاية القائمة.', returns: 'None' },
        { name: 'extend', kind: 'method', sig: 'list.extend(iterable)', desc: 'إضافة جميع عناصر مجموعة أو قائمة أخرى إلى نهاية القائمة.', returns: 'None' },
        { name: 'insert', kind: 'method', sig: 'list.insert(i, x)', desc: 'إدراج عنصر جديد في الفهرس المحدد i.', returns: 'None' },
        { name: 'remove', kind: 'method', sig: 'list.remove(x)', desc: 'حذف أول ظهور للعنصر x من القائمة (يثير ValueError إن لم يوجد).', returns: 'None' },
        { name: 'pop', kind: 'method', sig: 'list.pop([i]) -> item', desc: 'حذف وإرجاع العنصر عند الفهرس i (أو العنصر الأخير افتراضياً).' },
        { name: 'clear', kind: 'method', sig: 'list.clear()', desc: 'حذف جميع العناصر وإفراغ القائمة بالكامل.', returns: 'None' },
        { name: 'index', kind: 'method', sig: 'list.index(x[, start[, end]]) -> int', desc: 'إرجاع فهرس أول ظهور للعنصر x في القائمة.', returns: 'int' },
        { name: 'count', kind: 'method', sig: 'list.count(x) -> int', desc: 'حساب عدد مرات تكرار العنصر x في القائمة.', returns: 'int' },
        { name: 'sort', kind: 'method', sig: 'list.sort(key=None, reverse=False)', desc: 'ترتيب عناصر القائمة تصاعدياً أو تنازلياً في مكانها.', returns: 'None' },
        { name: 'reverse', kind: 'method', sig: 'list.reverse()', desc: 'عكس ترتيب عناصر القائمة في مكانها.', returns: 'None' },
        { name: 'copy', kind: 'method', sig: 'list.copy() -> list', desc: 'إرجاع نسخة سطحية مستقلة من القائمة.', returns: 'list' }
    ],
    tuple: [
        { name: 'count', kind: 'method', sig: 'tuple.count(value) -> int', desc: 'حساب عدد مرات تكرار القيمة داخل الصف (tuple).', returns: 'int' },
        { name: 'index', kind: 'method', sig: 'tuple.index(value[, start[, stop]]) -> int', desc: 'إرجاع فهرس أول ظهور للقيمة داخل الصف.', returns: 'int' }
    ],
    dict: [
        { name: 'get', kind: 'method', sig: 'dict.get(key, default=None)', desc: 'جلب قيمة المفتاح بأمان دون إثارة KeyError إذا لم يوجد.' },
        { name: 'keys', kind: 'method', sig: 'dict.keys() -> dict_keys', desc: 'إرجاع جميع مفاتيح القاموس.' },
        { name: 'values', kind: 'method', sig: 'dict.values() -> dict_values', desc: 'إرجاع جميع قيم القاموس.' },
        { name: 'items', kind: 'method', sig: 'dict.items() -> dict_items', desc: 'إرجاع أزواج (المفتاح، القيمة) للاستخدام في الحلقات.' },
        { name: 'update', kind: 'method', sig: 'dict.update([other])', desc: 'تحديث القاموس وإضافة أزواج مفتاح/قيمة من قاموس آخر.', returns: 'None' },
        { name: 'pop', kind: 'method', sig: 'dict.pop(key[, default])', desc: 'حذف المفتاح وإرجاع قيمته من القاموس.' },
        { name: 'popitem', kind: 'method', sig: 'dict.popitem() -> (key, value)', desc: 'حذف وإرجاع آخر زوج (مفتاح، قيمة) أُضيف للقاموس.', returns: 'tuple' },
        { name: 'setdefault', kind: 'method', sig: 'dict.setdefault(key, default=None)', desc: 'إرجاع قيمة المفتاح أو إضافته بالقيمة الافتراضية إن لم يوجد.' },
        { name: 'clear', kind: 'method', sig: 'dict.clear()', desc: 'مسح جميع المفاتيح والقيم من القاموس.', returns: 'None' },
        { name: 'copy', kind: 'method', sig: 'dict.copy() -> dict', desc: 'إنشاء نسخة سطحية مستقلة من القاموس.', returns: 'dict' },
        { name: 'fromkeys', kind: 'method', sig: 'dict.fromkeys(iterable, value=None) -> dict', desc: 'إنشاء قاموس جديد من قائمة مفاتيح بقيمة مبدئية موحدة.', returns: 'dict' }
    ],
    set: [
        { name: 'add', kind: 'method', sig: 'set.add(elem)', desc: 'إضافة عنصر جديد إلى المجموعة (إن لم يكن موجوداً).', returns: 'None' },
        { name: 'remove', kind: 'method', sig: 'set.remove(elem)', desc: 'حذف العنصر من المجموعة (يثير KeyError إن لم يوجد).', returns: 'None' },
        { name: 'discard', kind: 'method', sig: 'set.discard(elem)', desc: 'حذف العنصر من المجموعة بأمان دون خطأ إذا لم يكن موجوداً.', returns: 'None' },
        { name: 'pop', kind: 'method', sig: 'set.pop() -> elem', desc: 'حذف وإرجاع عنصر عشوائي من المجموعة.' },
        { name: 'clear', kind: 'method', sig: 'set.clear()', desc: 'حذف جميع العناصر من المجموعة.', returns: 'None' },
        { name: 'copy', kind: 'method', sig: 'set.copy() -> set', desc: 'إنشاء نسخة مستقلة من المجموعة.', returns: 'set' },
        { name: 'union', kind: 'method', sig: 'set.union(*others) -> set', desc: 'إرجاع مجموعة جديدة تضم اتحاد عناصر المجموعتين.', returns: 'set' },
        { name: 'intersection', kind: 'method', sig: 'set.intersection(*others) -> set', desc: 'إرجاع العناصر المشتركة فقط بين المجموعات.', returns: 'set' },
        { name: 'difference', kind: 'method', sig: 'set.difference(*others) -> set', desc: 'إرجاع العناصر الموجودة في هذه المجموعة وغير موجودة في الأخرى.', returns: 'set' },
        { name: 'symmetric_difference', kind: 'method', sig: 'set.symmetric_difference(other) -> set', desc: 'إرجاع العناصر غير المشتركة بين المجموعتين.', returns: 'set' },
        { name: 'update', kind: 'method', sig: 'set.update(*others)', desc: 'إضافة عناصر مجموعات أخرى إلى هذه المجموعة.', returns: 'None' },
        { name: 'intersection_update', kind: 'method', sig: 'set.intersection_update(*others)', desc: 'الاحتفاظ بالعناصر المشتركة فقط داخل نفس المجموعة.', returns: 'None' },
        { name: 'difference_update', kind: 'method', sig: 'set.difference_update(*others)', desc: 'إزالة العناصر الموجودة في المجموعات الأخرى.', returns: 'None' },
        { name: 'symmetric_difference_update', kind: 'method', sig: 'set.symmetric_difference_update(other)', desc: 'تحديث المجموعة بالعناصر غير المشتركة بينهما.', returns: 'None' },
        { name: 'issubset', kind: 'method', sig: 'set.issubset(other) -> bool', desc: 'التحقق من أن هذه المجموعة جزء من المجموعة الأخرى.', returns: 'bool' },
        { name: 'issuperset', kind: 'method', sig: 'set.issuperset(other) -> bool', desc: 'التحقق من أن هذه المجموعة تحوي جميع عناصر الأخرى.', returns: 'bool' },
        { name: 'isdisjoint', kind: 'method', sig: 'set.isdisjoint(other) -> bool', desc: 'التحقق من عدم وجود أي عناصر مشتركة بين المجموعتين.', returns: 'bool' }
    ],
    int: [
        { name: 'bit_length', kind: 'method', sig: 'int.bit_length() -> int', desc: 'عدد البتات اللازمة لتمثيل العدد الصحيح بالنظام الثنائي.', returns: 'int' },
        { name: 'to_bytes', kind: 'method', sig: 'int.to_bytes(length, byteorder) -> bytes', desc: 'تحويل العدد الصحيح إلى مصفوفة بايتات.', returns: 'bytes' },
        { name: 'from_bytes', kind: 'method', sig: 'int.from_bytes(bytes, byteorder) -> int', desc: 'تحويل مصفوفة بايتات إلى عدد صحيح.', returns: 'int' },
        { name: 'as_integer_ratio', kind: 'method', sig: 'int.as_integer_ratio() -> (int, int)', desc: 'إرجاع نسبة العدد كزوج (بسط، مقام).', returns: 'tuple' }
    ],
    float: [
        { name: 'is_integer', kind: 'method', sig: 'float.is_integer() -> bool', desc: 'التحقق مما إذا كان العدد العشري يساوي عدداً صحيحاً (مثل 5.0).', returns: 'bool' },
        { name: 'as_integer_ratio', kind: 'method', sig: 'float.as_integer_ratio() -> (int, int)', desc: 'تمثيل العدد العشري ككسر من عددين صحيحين.', returns: 'tuple' },
        { name: 'hex', kind: 'method', sig: 'float.hex() -> str', desc: 'تمثيل العدد العشري بنظام سداسي عشر.', returns: 'str' }
    ],
    file: [
        { name: 'read', kind: 'method', sig: 'file.read(size=-1) -> str', desc: 'قراءة محتوى الملف بالكامل أو بعدد محدد من المحارف.', returns: 'str' },
        { name: 'readline', kind: 'method', sig: 'file.readline() -> str', desc: 'قراءة سطر واحد فقط من الملف.', returns: 'str' },
        { name: 'readlines', kind: 'method', sig: 'file.readlines() -> list', desc: 'قراءة كافة أسطر الملف وإرجاعها في قائمة.', returns: 'list' },
        { name: 'write', kind: 'method', sig: 'file.write(text) -> int', desc: 'كتابة نص إلى داخل الملف.', returns: 'int' },
        { name: 'writelines', kind: 'method', sig: 'file.writelines(lines)', desc: 'كتابة قائمة من السطور النصية إلى الملف.', returns: 'None' },
        { name: 'close', kind: 'method', sig: 'file.close()', desc: 'إغلاق الملف وتحريره من الذاكرة.', returns: 'None' }
    ],
    math: [
        { name: 'sqrt', kind: 'function', sig: 'math.sqrt(x) -> float', desc: 'حساب الجذر التربيعي للعدد.', returns: 'float' },
        { name: 'pow', kind: 'function', sig: 'math.pow(x, y) -> float', desc: 'حساب x مرفوعاً للأس y كعدد عشري.', returns: 'float' },
        { name: 'ceil', kind: 'function', sig: 'math.ceil(x) -> int', desc: 'تقريب العدد للأعلى إلى أقرب عدد صحيح.', returns: 'int' },
        { name: 'floor', kind: 'function', sig: 'math.floor(x) -> int', desc: 'تقريب العدد للأسفل إلى أقرب عدد صحيح.', returns: 'int' },
        { name: 'factorial', kind: 'function', sig: 'math.factorial(n) -> int', desc: 'حساب مضروب العدد الصحيح n!.', returns: 'int' },
        { name: 'gcd', kind: 'function', sig: 'math.gcd(*integers) -> int', desc: 'حساب القاسم المشترك الأكبر.', returns: 'int' },
        { name: 'sin', kind: 'function', sig: 'math.sin(x) -> float', desc: 'حساب جيب الزاوية (بالراديان).', returns: 'float' },
        { name: 'cos', kind: 'function', sig: 'math.cos(x) -> float', desc: 'حساب جيب تمام الزاوية (بالراديان).', returns: 'float' },
        { name: 'tan', kind: 'function', sig: 'math.tan(x) -> float', desc: 'حساب ظل الزاوية (بالراديان).', returns: 'float' },
        { name: 'log', kind: 'function', sig: 'math.log(x[, base]) -> float', desc: 'حساب اللوغاريتم الطبيعي أو للأساس المحدد.', returns: 'float' },
        { name: 'log10', kind: 'function', sig: 'math.log10(x) -> float', desc: 'حساب اللوغاريتم للأساس 10.', returns: 'float' },
        { name: 'radians', kind: 'function', sig: 'math.radians(x) -> float', desc: 'تحويل الزاوية من درجات إلى راديان.', returns: 'float' },
        { name: 'degrees', kind: 'function', sig: 'math.degrees(x) -> float', desc: 'تحويل الزاوية من راديان إلى درجات.', returns: 'float' },
        { name: 'pi', kind: 'constant', sig: 'math.pi = 3.14159265...', desc: 'الثابت الرياضي ط (Pi).', returns: 'float' },
        { name: 'e', kind: 'constant', sig: 'math.e = 2.71828182...', desc: 'ثابت أويلر الرياضي (e).', returns: 'float' }
    ],
    random: [
        { name: 'randint', kind: 'function', sig: 'random.randint(a, b) -> int', desc: 'توليد عدد صحيح عشوائي بين a و b شاملاً الطرفين.', returns: 'int' },
        { name: 'randrange', kind: 'function', sig: 'random.randrange(start, stop[, step]) -> int', desc: 'اختيار عدد صحيح عشوائي من نطاق range.', returns: 'int' },
        { name: 'random', kind: 'function', sig: 'random.random() -> float', desc: 'توليد عدد عشري عشوائي بين 0.0 و 1.0.', returns: 'float' },
        { name: 'uniform', kind: 'function', sig: 'random.uniform(a, b) -> float', desc: 'توليد عدد عشري عشوائي بين a و b.', returns: 'float' },
        { name: 'choice', kind: 'function', sig: 'random.choice(seq)', desc: 'اختيار عنصر عشوائي واحد من القائمة أو التسلسل.' },
        { name: 'choices', kind: 'function', sig: 'random.choices(population, k=1) -> list', desc: 'اختيار k عناصر عشوائية مع إمكانية التكرار.', returns: 'list' },
        { name: 'sample', kind: 'function', sig: 'random.sample(population, k) -> list', desc: 'اختيار عينة عشوائية من k عناصر بدون تكرار.', returns: 'list' },
        { name: 'shuffle', kind: 'function', sig: 'random.shuffle(x)', desc: 'خلط ترتيب عناصر القائمة عشوائياً في مكانها.', returns: 'None' },
        { name: 'seed', kind: 'function', sig: 'random.seed(a=None)', desc: 'تثبيت بذرة التوليد العشوائي لإعادة إنتاج نفس النتائج.', returns: 'None' }
    ],
    json: [
        { name: 'loads', kind: 'function', sig: 'json.loads(s)', desc: 'تحويل نص JSON إلى قاموس أو قائمة بايثون.' },
        { name: 'dumps', kind: 'function', sig: 'json.dumps(obj, indent=None) -> str', desc: 'تحويل كائن بايثون (مثل dict) إلى نص JSON.', returns: 'str' },
        { name: 'load', kind: 'function', sig: 'json.load(fp)', desc: 'قراءة بيانات JSON من ملف مفتوح.' },
        { name: 'dump', kind: 'function', sig: 'json.dump(obj, fp)', desc: 'كتابة كائن بايثون بصيغة JSON داخل ملف.', returns: 'None' }
    ]
};

// ملء PYTHON_DOCS تلقائياً بجميع الميثودات أيضاً لدعم التلميح عند تمرير الفأرة
Object.keys(PYTHON_TYPE_METHODS).forEach(typeName => {
    PYTHON_TYPE_METHODS[typeName].forEach(m => {
        if (!PYTHON_DOCS[m.name]) {
            PYTHON_DOCS[m.name] = {
                kind: m.kind,
                fromTypeMember: true,
                type: `${typeName}.${m.name}`,
                sig: m.sig,
                desc: m.desc
            };
        }
    });
});

// استنتاج نوع التعبير البرمجي في بايثون لتحديد الميثودات الخاصة بكل كائن بدقة
function hasTopLevelComma(inner) {
    let depth = 0, inS = false, inD = false, esc = false;
    for (let i = 0; i < inner.length; i++) {
        const ch = inner[i];
        if (esc) { esc = false; continue; }
        if (ch === '\\') { esc = true; continue; }
        if (ch === "'" && !inD) inS = !inS;
        else if (ch === '"' && !inS) inD = !inD;
        else if (!inS && !inD) {
            if ('([{'.includes(ch)) depth++;
            else if (')]}'.includes(ch)) depth--;
            else if (ch === ',' && depth === 0) return true;
        }
    }
    return false;
}

function hasTopLevelColon(inner) {
    let depth = 0, inS = false, inD = false, esc = false;
    for (let i = 0; i < inner.length; i++) {
        const ch = inner[i];
        if (esc) { esc = false; continue; }
        if (ch === '\\') { esc = true; continue; }
        if (ch === "'" && !inD) inS = !inS;
        else if (ch === '"' && !inS) inD = !inD;
        else if (!inS && !inD) {
            if ('([{'.includes(ch)) depth++;
            else if (')]}'.includes(ch)) depth--;
            else if (ch === ':' && depth === 0) return true;
        }
    }
    return false;
}

function splitTopLevelDots(expr) {
    const parts = [];
    let cur = '';
    let depth = 0, inS = false, inD = false, esc = false;
    for (let i = 0; i < expr.length; i++) {
        const ch = expr[i];
        if (esc) { esc = false; cur += ch; continue; }
        if (ch === '\\') { esc = true; cur += ch; continue; }
        if (ch === "'" && !inD) inS = !inS;
        else if (ch === '"' && !inS) inD = !inD;
        else if (!inS && !inD) {
            if ('([{'.includes(ch)) depth++;
            else if (')]}'.includes(ch)) depth = Math.max(0, depth - 1);
            else if (ch === '.' && depth === 0) {
                parts.push(cur.trim());
                cur = '';
                continue;
            }
        }
        cur += ch;
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts;
}

function extractUserClassesAndMethods(code) {
    const classes = {};
    const lines = (code || '').split('\n');
    let activeClass = null;
    let classIndent = 0;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const indent = line.match(/^\s*/)[0].length;

        const clsMatch = trimmed.match(/^class\s+([a-zA-Z_]\w*)/);
        if (clsMatch) {
            activeClass = clsMatch[1];
            classIndent = indent;
            if (!classes[activeClass]) classes[activeClass] = [];
            continue;
        }

        if (activeClass) {
            if (indent <= classIndent) {
                activeClass = null;
            } else {
                const defMatch = trimmed.match(/^def\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)/);
                if (defMatch && !defMatch[1].startsWith('__')) {
                    const params = defMatch[2].split(',').map(s => s.trim()).filter(s => s && s !== 'self');
                    classes[activeClass].push({
                        name: defMatch[1],
                        kind: 'method',
                        sig: `${activeClass}.${defMatch[1]}(${params.join(', ')})`,
                        desc: `ميثود معرّف داخل الصنف ${activeClass}.`
                    });
                }
            }
        }
    }
    return classes;
}

function inferPythonType(codeUntilCursor, expr, depth = 0) {
    if (!expr || depth > 4) return null;
    const trimmed = expr.trim();
    if (!trimmed) return null;

    // سلاسل متصلة بالنقطة مثل "hi".strip().split()
    const parts = splitTopLevelDots(trimmed);
    if (parts.length > 1) {
        let baseType = inferPythonType(codeUntilCursor, parts[0], depth + 1);
        for (let i = 1; i < parts.length && baseType; i++) {
            const seg = parts[i].replace(/\([\s\S]*\)$/, '').trim();
            const methods = PYTHON_TYPE_METHODS[baseType];
            if (!methods) { baseType = null; break; }
            const m = methods.find(item => item.name === seg);
            baseType = (m && m.returns && m.returns !== 'None') ? m.returns : null;
        }
        return baseType;
    }

    // 1. نصوص (Literals)
    if (/^(?:f|r|b|fr|rf)?(['"])[\s\S]*\1$/i.test(trimmed)) return 'str';
    if (/^\[[\s\S]*\]$/.test(trimmed)) return 'list';
    if (/^\([\s\S]*\)$/.test(trimmed)) {
        const inner = trimmed.slice(1, -1).trim();
        if (inner === '' || hasTopLevelComma(inner)) return 'tuple';
        return inferPythonType(codeUntilCursor, inner, depth + 1);
    }
    if (/^\{[\s\S]*\}$/.test(trimmed)) {
        const inner = trimmed.slice(1, -1).trim();
        if (inner === '' || hasTopLevelColon(inner)) return 'dict';
        return 'set';
    }
    if (/^(True|False)$/.test(trimmed)) return 'bool';
    if (/^-?\d+\.\d*$/.test(trimmed) || /^-?\.\d+$/.test(trimmed)) return 'float';
    if (/^-?\d+$/.test(trimmed)) return 'int';

    // 2. استدعاء دوال أو منشئات
    const callMatch = trimmed.match(/^([a-zA-Z_]\w*)\s*\([\s\S]*\)$/);
    if (callMatch) {
        const fn = callMatch[1];
        const fnReturnMap = {
            str: 'str', input: 'str', repr: 'str', chr: 'str', hex: 'str', bin: 'str', oct: 'str', format: 'str', ascii: 'str',
            list: 'list', sorted: 'list', dir: 'list',
            dict: 'dict', vars: 'dict', globals: 'dict', locals: 'dict',
            tuple: 'tuple', divmod: 'tuple',
            set: 'set', frozenset: 'set',
            int: 'int', len: 'int', ord: 'int', id: 'int', hash: 'int',
            float: 'float',
            bool: 'bool', isinstance: 'bool', issubclass: 'bool', callable: 'bool', hasattr: 'bool', all: 'bool', any: 'bool',
            open: 'file'
        };
        if (fnReturnMap[fn]) return fnReturnMap[fn];
        const userClasses = extractUserClassesAndMethods(codeUntilCursor);
        if (userClasses[fn]) return `class:${fn}`;
        return null;
    }

    // 3. أسماء الأنواع أو المكتبات مباشرة
    if (PYTHON_TYPE_METHODS[trimmed]) return trimmed;

    // 4. تتبع المتغيرات والاستيرادات والتعريفات داخل الكود حتى موضع المؤشر
    if (/^[a-zA-Z_]\w*$/.test(trimmed)) {
        const lines = (codeUntilCursor || '').split('\n');
        let resolvedType = null;

        for (let i = 0; i < lines.length; i++) {
            const line = stripPythonInlineComment(lines[i]).trim();
            if (!line) continue;

            // import math / import random as r
            const impMatch = line.match(new RegExp(`^import\\s+(math|random|json)(?:\\s+as\\s+([a-zA-Z_]\\w*))?$`));
            if (impMatch) {
                const modName = impMatch[1];
                const alias = impMatch[2] || modName;
                if (alias === trimmed) resolvedType = modName;
            }

            // معاملات الدوال ذات التحديد النوعي def f(d: dict):
            const defParamMatch = line.match(/^def\s+[a-zA-Z_]\w*\s*\(([^)]*)\)/);
            if (defParamMatch) {
                defParamMatch[1].split(',').forEach(p => {
                    const pm = p.trim().match(/^([a-zA-Z_]\w*)\s*:\s*([a-zA-Z_]\w*)/);
                    if (pm && pm[1] === trimmed && PYTHON_TYPE_METHODS[pm[2]]) {
                        resolvedType = pm[2];
                    }
                });
            }

            // تعيين بنوع صريح var: dict = ...
            const typedAssign = line.match(new RegExp(`^${trimmed}\\s*:\\s*(str|list|tuple|dict|set|int|float|bool)\\b(?:\\s*=\\s*(.+))?$`));
            if (typedAssign) {
                resolvedType = typedAssign[1];
                continue;
            }

            // إسناد عادي var = expr
            const assignMatch = line.match(new RegExp(`^${trimmed}\\s*=\\s*(.+)$`));
            if (assignMatch && !line.startsWith('==')) {
                const rhs = assignMatch[1].trim();
                if (rhs !== trimmed) {
                    const inferred = inferPythonType(lines.slice(0, i).join('\n'), rhs, depth + 1);
                    if (inferred) resolvedType = inferred;
                }
            }
        }
        return resolvedType;
    }

    return null;
}

// استخراج سياق معامل النقطة '.' بدقة حتى مع كتابة أحرف بعد النقطة (مثل d.ge)
function extractDotContext(lineUntilCur) {
    const partialMatch = lineUntilCur.match(/([a-zA-Z_]\w*)$/);
    const partial = partialMatch ? partialMatch[1] : '';
    const beforePartial = lineUntilCur.slice(0, lineUntilCur.length - partial.length);
    if (!/\.\s*$/.test(beforePartial)) return null;

    const beforeDot = beforePartial.replace(/\.\s*$/, '');
    // تجنب الظهور عند كتابة الأرقام العشرية مثل 3.14
    if (/(?:^|[^\w.)\]}"'])\d+$/.test(beforeDot)) return null;

    let i = beforeDot.length - 1;
    let paren = 0, bracket = 0, brace = 0;
    let inS = false, inD = false;

    while (i >= 0) {
        const ch = beforeDot[i];
        const prev = i > 0 ? beforeDot[i - 1] : '';
        if (inS) {
            if (ch === "'" && prev !== '\\') inS = false;
            i--;
            continue;
        }
        if (inD) {
            if (ch === '"' && prev !== '\\') inD = false;
            i--;
            continue;
        }
        if (ch === "'") { inS = true; i--; continue; }
        if (ch === '"') { inD = true; i--; continue; }

        if (ch === ')') { paren++; i--; continue; }
        if (ch === '(') {
            if (paren > 0) { paren--; i--; continue; }
            break;
        }
        if (ch === ']') { bracket++; i--; continue; }
        if (ch === '[') {
            if (bracket > 0) { bracket--; i--; continue; }
            break;
        }
        if (ch === '}') { brace++; i--; continue; }
        if (ch === '{') {
            if (brace > 0) { brace--; i--; continue; }
            break;
        }

        if (paren === 0 && bracket === 0 && brace === 0) {
            if (!/[a-zA-Z0-9_.]/.test(ch)) {
                break;
            }
        }
        i--;
    }

    const expr = beforeDot.slice(i + 1).trim();
    if (!expr) return null;
    return {
        expr,
        partial,
        fromCh: lineUntilCur.length - partial.length
    };
}

// إظهار كارت التلميحات الذكية للوظائف والميثودات والأخطاء عند تحريك الفأرة (Hover Card)
function initHoverTooltips(cm) {
    if (!cm) return;
    let tooltip = document.getElementById('cm-python-hover-card');
    if (!tooltip) {
        tooltip = document.createElement('div');
        tooltip.id = 'cm-python-hover-card';
        tooltip.className = 'cm-python-tooltip';
        tooltip.style.display = 'none';
        document.body.appendChild(tooltip);
    }

    const wrapper = cm.getWrapperElement();
    let hideTimer = null;

    wrapper.addEventListener('mousemove', (e) => {
        clearTimeout(hideTimer);
        const pos = cm.coordsChar({ left: e.clientX, top: e.clientY });
        if (!pos) {
            tooltip.style.display = 'none';
            return;
        }

        const token = cm.getTokenAt(pos);
        if (!token || !token.string) {
            tooltip.style.display = 'none';
            return;
        }

        const word = token.string.trim().replace(/^[^\w]+|[^\w]+$/g, '');
        if (!word) {
            tooltip.style.display = 'none';
            return;
        }

        let info = null;
        // التحقق مما إذا كانت الكلمة ميثود بعد نقطة (مثل d.pop) لعرض توثيق النوع الصحيح
        const lineText = cm.getLine(pos.line) || '';
        const beforeWord = lineText.slice(0, token.start);
        if (/\.\s*$/.test(beforeWord)) {
            const ctx = extractDotContext(lineText.slice(0, token.end));
            if (ctx) {
                const codeUpToLine = cm.getRange({ line: 0, ch: 0 }, { line: pos.line, ch: token.end });
                const objType = inferPythonType(codeUpToLine, ctx.expr);
                if (objType && PYTHON_TYPE_METHODS[objType]) {
                    const m = PYTHON_TYPE_METHODS[objType].find(item => item.name === word);
                    if (m) {
                        info = { type: `ميثود ${objType}`, sig: m.sig, desc: m.desc };
                    }
                }
            }
        }

        if (!info && PYTHON_DOCS[word]) {
            info = PYTHON_DOCS[word];
        }

        if (!info) {
            tooltip.style.display = 'none';
            return;
        }

        tooltip.innerHTML = `
            <div class="tooltip-header">
                <span class="tooltip-name">${word}</span>
                <span class="tooltip-type">${info.type}</span>
            </div>
            <div class="tooltip-sig"><code></code></div>
            <div class="tooltip-desc"></div>
        `;
        tooltip.querySelector('.tooltip-sig code').textContent = info.sig;
        tooltip.querySelector('.tooltip-desc').textContent = info.desc;

        tooltip.style.left = `${Math.min(window.innerWidth - 390, e.pageX + 12)}px`;
        tooltip.style.top = `${e.pageY + 14}px`;
        tooltip.style.display = 'block';
    });

    wrapper.addEventListener('mouseleave', () => {
        hideTimer = setTimeout(() => {
            tooltip.style.display = 'none';
        }, 150);
    });
}

// دالة تهميش أو إلغاء تهميش السطر أو الأسطر المحددة في CodeMirror (Ctrl + /)
function toggleCommentCM(cm) {
    cm.operation(() => {
        const anchor = cm.getCursor('anchor');
        const head = cm.getCursor('head');
        const start = cm.getCursor('from');
        const end = cm.getCursor('to');
        const hasSelection = cm.somethingSelected();
        let fromLine = start.line;
        let toLine = end.line;
        if (hasSelection && end.ch === 0 && toLine > fromLine) {
            toLine--;
        }

        const lines = [];
        for (let l = fromLine; l <= toLine; l++) {
            lines.push(cm.getLine(l));
        }

        const nonEmptyLines = lines.filter(l => l.trim() !== '');
        if (nonEmptyLines.length === 0) {
            // إذا كان السطر فارغاً نضع '# ' مباشرة
            cm.replaceRange('# ', { line: fromLine, ch: 0 }, { line: fromLine, ch: 0 });
            cm.setCursor({ line: fromLine, ch: 2 });
            return;
        }

        const allCommented = nonEmptyLines.every(l => l.trim().startsWith('#'));

        if (allCommented) {
            let firstDelta = 0;
            let lastDelta = 0;
            for (let l = fromLine; l <= toLine; l++) {
                const lineText = cm.getLine(l);
                const m = lineText.match(/^(\s*)(#\s?)/);
                if (m) {
                    const removeStart = m[1].length;
                    const removeLen = m[2].length;
                    cm.replaceRange('', { line: l, ch: removeStart }, { line: l, ch: removeStart + removeLen });
                    if (l === fromLine) firstDelta = -removeLen;
                    if (l === toLine) lastDelta = -removeLen;
                }
            }
            if (!hasSelection) {
                cm.setCursor({ line: head.line, ch: Math.max(0, head.ch + firstDelta) });
            } else {
                const newAnchorCh = anchor.line === fromLine ? Math.max(0, anchor.ch + firstDelta) : Math.max(0, anchor.ch + lastDelta);
                const newHeadCh = head.line === fromLine ? Math.max(0, head.ch + firstDelta) : Math.max(0, head.ch + lastDelta);
                cm.setSelection({ line: anchor.line, ch: newAnchorCh }, { line: head.line, ch: newHeadCh });
            }
        } else {
            let minIndent = Infinity;
            nonEmptyLines.forEach(l => {
                const ind = l.match(/^\s*/)[0].length;
                if (ind < minIndent) minIndent = ind;
            });
            if (!isFinite(minIndent)) minIndent = 0;

            for (let l = fromLine; l <= toLine; l++) {
                const lineText = cm.getLine(l);
                if (lineText.trim() !== '') {
                    cm.replaceRange('# ', { line: l, ch: minIndent }, { line: l, ch: minIndent });
                }
            }
            if (!hasSelection) {
                cm.setCursor({ line: head.line, ch: head.ch + (head.ch >= minIndent ? 2 : 0) });
            } else {
                cm.setSelection(
                    { line: anchor.line, ch: anchor.ch + (anchor.ch >= minIndent ? 2 : 0) },
                    { line: head.line, ch: head.ch + (head.ch >= minIndent ? 2 : 0) }
                );
            }
        }
    });
}

// دالة تكرار السطر الحالي أو الأسطر المحددة لأعلى أو لأسفل في CodeMirror (Alt + Shift + Up/Down)
function duplicateLineCM(cm, isUp) {
    cm.operation(() => {
        const hasSelection = cm.somethingSelected();
        const anchor = cm.getCursor('anchor');
        const head = cm.getCursor('head');
        const from = cm.getCursor('from');
        const to = cm.getCursor('to');
        let fromLine = from.line;
        let toLine = to.line;
        if (hasSelection && to.ch === 0 && toLine > fromLine) {
            toLine--;
        }

        const blockLines = [];
        for (let l = fromLine; l <= toLine; l++) {
            blockLines.push(cm.getLine(l));
        }
        const blockText = blockLines.join('\n');
        const count = toLine - fromLine + 1;

        if (isUp) {
            cm.replaceRange(blockText + '\n', { line: fromLine, ch: 0 });
            if (hasSelection) {
                cm.setSelection(anchor, head);
            } else {
                cm.setCursor(head);
            }
        } else {
            const endLineText = cm.getLine(toLine);
            cm.replaceRange('\n' + blockText, { line: toLine, ch: endLineText.length });
            if (hasSelection) {
                cm.setSelection(
                    { line: anchor.line + count, ch: anchor.ch },
                    { line: head.line + count, ch: head.ch }
                );
            } else {
                cm.setCursor({ line: head.line + count, ch: head.ch });
            }
        }
    });
}

// دالة تحريك السطر الحالي أو الأسطر المحددة لأعلى أو لأسفل في CodeMirror (Alt + Up/Down)
function moveLineCM(cm, isUp) {
    cm.operation(() => {
        const hasSelection = cm.somethingSelected();
        const anchor = cm.getCursor('anchor');
        const head = cm.getCursor('head');
        const from = cm.getCursor('from');
        const to = cm.getCursor('to');
        let fromLine = from.line;
        let toLine = to.line;
        if (hasSelection && to.ch === 0 && toLine > fromLine) {
            toLine--;
        }

        if (isUp) {
            if (fromLine <= 0) return;
            const prevLine = cm.getLine(fromLine - 1);
            const blockLines = [];
            for (let l = fromLine; l <= toLine; l++) blockLines.push(cm.getLine(l));
            const lastLen = cm.getLine(toLine).length;
            cm.replaceRange(
                blockLines.join('\n') + '\n' + prevLine,
                { line: fromLine - 1, ch: 0 },
                { line: toLine, ch: lastLen }
            );
            if (hasSelection) {
                cm.setSelection(
                    { line: anchor.line - 1, ch: anchor.ch },
                    { line: head.line - 1, ch: head.ch }
                );
            } else {
                cm.setCursor({ line: head.line - 1, ch: head.ch });
            }
        } else {
            if (toLine >= cm.lineCount() - 1) return;
            const nextLine = cm.getLine(toLine + 1);
            const blockLines = [];
            for (let l = fromLine; l <= toLine; l++) blockLines.push(cm.getLine(l));
            cm.replaceRange(
                nextLine + '\n' + blockLines.join('\n'),
                { line: fromLine, ch: 0 },
                { line: toLine + 1, ch: nextLine.length }
            );
            if (hasSelection) {
                cm.setSelection(
                    { line: anchor.line + 1, ch: anchor.ch },
                    { line: head.line + 1, ch: head.ch }
                );
            } else {
                cm.setCursor({ line: head.line + 1, ch: head.ch });
            }
        }
    });
}

// حذف السطر بالكامل في CodeMirror (Ctrl + Shift + K)
function deleteLineCM(cm) {
    cm.operation(() => {
        const from = cm.getCursor('from');
        const to = cm.getCursor('to');
        const total = cm.lineCount();
        if (from.line === 0 && to.line >= total - 1) {
            cm.setValue('');
        } else if (to.line >= total - 1) {
            const prevLen = cm.getLine(from.line - 1).length;
            cm.replaceRange('', { line: from.line - 1, ch: prevLen }, { line: to.line, ch: cm.getLine(to.line).length });
        } else {
            cm.replaceRange('', { line: from.line, ch: 0 }, { line: to.line + 1, ch: 0 });
        }
    });
}

// تنسيق الكود في CodeMirror (Shift + Alt + F)
function formatCodeCM(cm) {
    const code = cm.getValue();
    if (!code.trim()) return;
    const cur = cm.getCursor();
    const lines = code.split('\n');
    const formatted = lines.map(line => {
        let trimmedRight = line.replace(/\s+$/, '');
        if (!trimmedRight.includes('"') && !trimmedRight.includes("'") && !trimmedRight.trim().startsWith('#')) {
            trimmedRight = trimmedRight
                .replace(/\s*([=+\-*/<>]=?|==|!=)\s*/g, ' $1 ')
                .replace(/\s*,\s*/g, ', ')
                .replace(/\s*:\s*$/, ':');
        }
        return trimmedRight;
    }).join('\n');
    cm.setValue(formatted);
    cm.setCursor(cur);
}

// دالة تحديد الكلمات المتطابقة التالية للتعديل المتزامن (Shift + D و Ctrl + D)
function selectNextOccurrence(cm) {
    let word = "";
    if (cm.somethingSelected()) {
        word = cm.getSelection();
    } else {
        const cur = cm.getCursor();
        const token = cm.getTokenAt(cur);
        if (token && token.string && /\w+/.test(token.string)) {
            word = token.string;
            cm.setSelection({ line: cur.line, ch: token.start }, { line: cur.line, ch: token.end });
            return;
        }
    }
    if (!word) return;

    const selections = cm.listSelections();
    const lastSel = selections[selections.length - 1];
    const fromLine = lastSel ? Math.max(lastSel.anchor.line, lastSel.head.line) : 0;
    const fromCh = lastSel ? Math.max(lastSel.anchor.ch, lastSel.head.ch) : 0;

    const lineCount = cm.lineCount();
    let found = false;

    for (let l = fromLine; l < lineCount; l++) {
        const lineText = cm.getLine(l);
        const startIdx = (l === fromLine) ? fromCh : 0;
        const idx = lineText.indexOf(word, startIdx);
        if (idx !== -1) {
            cm.addSelection({ line: l, ch: idx }, { line: l, ch: idx + word.length });
            found = true;
            break;
        }
    }

    if (!found) {
        for (let l = 0; l <= fromLine; l++) {
            const lineText = cm.getLine(l);
            const endIdx = (l === fromLine) ? fromCh : lineText.length;
            const idx = lineText.indexOf(word, 0);
            if (idx !== -1 && idx < endIdx) {
                cm.addSelection({ line: l, ch: idx }, { line: l, ch: idx + word.length });
                found = true;
                break;
            }
        }
    }
}

// دالة الرجوع 4 مسافات ذكية عند ضغط Backspace داخل المسافات البادئة
function smartBackspace(cm) {
    if (cm.somethingSelected()) {
        cm.replaceSelection("");
        return;
    }
    const cur = cm.getCursor();
    const line = cm.getLine(cur.line);
    const beforeCursor = line.slice(0, cur.ch);
    if (/^\s+$/.test(beforeCursor) && beforeCursor.length > 0) {
        const currentIndent = beforeCursor.length;
        const targetIndent = Math.max(0, currentIndent - (currentIndent % 4 === 0 ? 4 : currentIndent % 4));
        cm.replaceRange("", { line: cur.line, ch: targetIndent }, { line: cur.line, ch: currentIndent });
    } else {
        CodeMirror.commands.delCharBefore(cm);
    }
}

// تسجيل مزود الإكمال التلقائي الذكي لبايثون بأسلوب VS Code (الدوال المدمجة + ميثودات كل كائن + شرح الوظيفة)
function createHintRenderItem(item) {
    const kindLabels = {
        method: { badge: 'm', cls: 'hint-kind-method' },
        function: { badge: 'f', cls: 'hint-kind-func' },
        class: { badge: 'C', cls: 'hint-kind-class' },
        keyword: { badge: 'k', cls: 'hint-kind-kw' },
        variable: { badge: 'v', cls: 'hint-kind-var' },
        constant: { badge: 'c', cls: 'hint-kind-const' }
    };
    const meta = kindLabels[item.kind] || kindLabels.function;
    return {
        text: item.text,
        displayText: item.text,
        _meta: item,
        render: function(el) {
            const row = document.createElement('div');
            row.className = 'cm-hint-row';

            const left = document.createElement('div');
            left.className = 'cm-hint-left';

            const badge = document.createElement('span');
            badge.className = `cm-hint-badge ${meta.cls}`;
            badge.textContent = meta.badge;
            left.appendChild(badge);

            const nameSpan = document.createElement('span');
            nameSpan.className = 'cm-hint-name';
            nameSpan.textContent = item.text;
            left.appendChild(nameSpan);

            if (item.owner) {
                const ownerSpan = document.createElement('span');
                ownerSpan.className = 'cm-hint-owner';
                ownerSpan.textContent = item.owner;
                left.appendChild(ownerSpan);
            }

            row.appendChild(left);

            if (item.desc) {
                const descSpan = document.createElement('span');
                descSpan.className = 'cm-hint-short-desc';
                descSpan.setAttribute('dir', 'rtl');
                descSpan.textContent = item.desc;
                row.appendChild(descSpan);
            }

            el.appendChild(row);
        }
    };
}

function attachHintDocPanel(hintResult) {
    const removeDocPanel = () => {
        const old = document.getElementById('cm-hint-doc-panel');
        if (old) old.remove();
    };

    if (!window.CodeMirror || !CodeMirror.on) return;

    CodeMirror.on(hintResult, 'select', (completion, element) => {
        const meta = completion && completion._meta;
        if (!meta || (!meta.sig && !meta.desc)) {
            removeDocPanel();
            return;
        }
        let panel = document.getElementById('cm-hint-doc-panel');
        if (!panel) {
            panel = document.createElement('div');
            panel.id = 'cm-hint-doc-panel';
            panel.className = 'cm-hint-doc-panel';
            document.body.appendChild(panel);
        }
        panel.innerHTML = `
            <div class="hint-doc-header" dir="rtl">
                <span class="hint-doc-title" dir="ltr"></span>
                <span class="hint-doc-owner"></span>
            </div>
            ${meta.sig ? '<div class="hint-doc-sig" dir="ltr"><code></code></div>' : ''}
            <div class="hint-doc-desc" dir="rtl"></div>
        `;
        panel.querySelector('.hint-doc-title').textContent = meta.text;
        panel.querySelector('.hint-doc-owner').textContent = meta.owner || meta.kind || 'Python';
        const sigEl = panel.querySelector('.hint-doc-sig code');
        if (sigEl) sigEl.textContent = meta.sig;
        panel.querySelector('.hint-doc-desc').textContent = meta.desc || '';

        const ul = element && element.parentNode;
        if (ul && ul.getBoundingClientRect) {
            const rect = ul.getBoundingClientRect();
            const panelW = 310;
            const spaceRight = window.innerWidth - rect.right;
            const spaceLeft = rect.left;
            let left = rect.right + 6;
            let top = rect.top;
            if (spaceRight < panelW + 12 && spaceLeft >= panelW + 12) {
                left = rect.left - panelW - 6;
            } else if (spaceRight < panelW + 12) {
                left = Math.max(8, Math.min(rect.left, window.innerWidth - panelW - 10));
                top = rect.bottom + 6;
            }
            panel.style.left = `${left + window.scrollX}px`;
            panel.style.top = `${Math.min(window.innerHeight - 130, top) + window.scrollY}px`;
        }
    });

    CodeMirror.on(hintResult, 'close', removeDocPanel);
}

if (window.CodeMirror && CodeMirror.registerHelper) {
    CodeMirror.registerHelper("hint", "python", function(cm) {
        const cur = cm.getCursor();
        const line = cm.getLine(cur.line);
        const lineUntilCur = line.slice(0, cur.ch);
        const codeUntilCursor = cm.getRange({ line: 0, ch: 0 }, cur);

        // 1. الإكمال بعد علامة النقطة '.' (عرض ميثودات الكائن الخاص بالمتغير أو النوع فقط + وظيفتها)
        const dotCtx = extractDotContext(lineUntilCur);
        if (dotCtx) {
            const objType = inferPythonType(codeUntilCursor, dotCtx.expr);
            const partialLower = (dotCtx.partial || '').toLowerCase();
            let rawItems = [];

            if (objType && objType.startsWith('class:')) {
                const clsName = objType.slice(6);
                const userClasses = extractUserClassesAndMethods(cm.getValue());
                const clsMethods = userClasses[clsName] || [];
                rawItems = clsMethods.map(m => ({
                    text: m.name,
                    kind: m.kind || 'method',
                    owner: clsName,
                    sig: m.sig,
                    desc: m.desc
                }));
            } else if (objType && PYTHON_TYPE_METHODS[objType]) {
                rawItems = PYTHON_TYPE_METHODS[objType].map(m => ({
                    text: m.name,
                    kind: m.kind || 'method',
                    owner: objType,
                    sig: m.sig,
                    desc: m.desc
                }));
            } else {
                // في حال عدم إمكانية تحديد نوع المتغير مسبقاً، نعرض الميثودات الشائعة موضحاً بجانب كل منها نوع الكائن التابع له
                const seen = new Set();
                ['list', 'str', 'dict', 'set', 'tuple'].forEach(t => {
                    PYTHON_TYPE_METHODS[t].forEach(m => {
                        const key = `${t}.${m.name}`;
                        if (!seen.has(key)) {
                            seen.add(key);
                            rawItems.push({
                                text: m.name,
                                kind: m.kind || 'method',
                                owner: t,
                                sig: m.sig,
                                desc: m.desc
                            });
                        }
                    });
                });
            }

            const filtered = partialLower
                ? rawItems.filter(it => it.text.toLowerCase().startsWith(partialLower))
                : rawItems;

            const result = {
                list: filtered.map(createHintRenderItem),
                from: { line: cur.line, ch: dotCtx.fromCh },
                to: { line: cur.line, ch: cur.ch }
            };
            attachHintDocPanel(result);
            return result;
        }

        // 2. اقتراح المتغيرات المعرفة + جميع الدوال المدمجة في بايثون + الكلمات المفتاحية مع وظيفتها
        const identMatch = lineUntilCur.match(/([a-zA-Z_]\w*)$/);
        const word = identMatch ? identMatch[1] : '';
        const wordStartCh = identMatch ? cur.ch - word.length : cur.ch;

        const code = cm.getValue();
        const customIdentifiers = new Set();
        const varRegex = /(?:def\s+([a-zA-Z_]\w*)|class\s+([a-zA-Z_]\w*)|for\s+([a-zA-Z_]\w*)|import\s+([a-zA-Z_]\w*)|(?:^|\n)\s*([a-zA-Z_]\w*)(?:\s*:\s*\w+)?\s*=)/g;
        let match;
        while ((match = varRegex.exec(code)) !== null) {
            const id = match[1] || match[2] || match[3] || match[4] || match[5];
            if (id && id.length > 0 && !PYTHON_DOCS[id]) {
                customIdentifiers.add(id);
            }
        }

        const items = [];
        customIdentifiers.forEach(id => {
            const inferred = inferPythonType(codeUntilCursor, id);
            items.push({
                text: id,
                kind: 'variable',
                owner: inferred ? inferred.replace(/^class:/, '') : 'متغير',
                sig: inferred ? `${id}: ${inferred.replace(/^class:/, '')}` : id,
                desc: 'معرّف مسبقاً في الكود الحالي.'
            });
        });

        Object.keys(PYTHON_DOCS).forEach(name => {
            const doc = PYTHON_DOCS[name];
            // عدم خلط ميثودات النقطة أو دوال الوحدات في الإكمال العام
            if (doc.kind === 'method' || doc.fromTypeMember) return;
            items.push({
                text: name,
                kind: doc.kind || 'function',
                owner: doc.kind === 'keyword' ? 'keyword' : 'built-in',
                sig: doc.sig,
                desc: doc.desc
            });
        });

        const wordLower = word.toLowerCase();
        const filtered = wordLower
            ? items.filter(it => it.text.toLowerCase().startsWith(wordLower))
            : items;

        // ترتيب ذكي: المطابقة الأقرب أولاً ثم الدوال المدمجة والمتغيرات
        filtered.sort((a, b) => {
            if (a.kind === 'variable' && b.kind !== 'variable') return -1;
            if (b.kind === 'variable' && a.kind !== 'variable') return 1;
            return a.text.localeCompare(b.text);
        });

        const result = {
            list: filtered.map(createHintRenderItem),
            from: { line: cur.line, ch: wordStartCh },
            to: { line: cur.line, ch: cur.ch }
        };
        attachHintDocPanel(result);
        return result;
    });
}

// تهيئة محرر CodeMirror الاحترافي لموقع شيفرة
let sandboxCM = null;

function initSandboxCodeMirror() {
    if (sandboxCM || !window.CodeMirror) return;
    const textarea = document.getElementById('sandbox-code-editor');
    const container = document.querySelector('.sandbox-editor-container');
    if (!textarea || !container) return;

    container.classList.add('has-codemirror');

    // اكتشاف أجهزة اللمس/الهواتف لاستخدام contenteditable الأصلي من CodeMirror (يحل مشاكل المؤشر وتحديد الكل والمسح على الموبايل)
    const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

    sandboxCM = CodeMirror.fromTextArea(textarea, {
        mode: 'python',
        theme: 'material-darker',
        inputStyle: isTouchDevice ? 'contenteditable' : 'textarea',
        viewportMargin: Infinity,
        spellcheck: false,
        autocorrect: false,
        autocapitalize: false,
        lineNumbers: true,
        matchBrackets: true,
        autoCloseBrackets: !isTouchDevice,
        indentUnit: 4,
        tabSize: 4,
        indentWithTabs: false,
        lineWrapping: false,
        extraKeys: {
            "Ctrl-Space": "autocomplete",
            "Ctrl-Enter": () => {
                if (sandboxRunBtn) sandboxRunBtn.click();
            },
            "Cmd-Enter": () => {
                if (sandboxRunBtn) sandboxRunBtn.click();
            },
            "Tab": (cm) => {
                if (cm.somethingSelected()) {
                    cm.indentSelection("add");
                } else {
                    cm.replaceSelection("    ", "end");
                }
            },
            "Shift-Tab": (cm) => {
                cm.indentSelection("subtract");
            },
            "Shift-D": (cm) => selectNextOccurrence(cm),
            "Ctrl-D": (cm) => selectNextOccurrence(cm),
            "Cmd-D": (cm) => selectNextOccurrence(cm),
            "Backspace": (cm) => {
                if (isTouchDevice) return CodeMirror.Pass;
                smartBackspace(cm);
            }
        }
    });

    // طبقة تلوين دلالية مطابقة تماماً لألوان VS Code Dark+ (True/False/None والكلمات المفتاحية والدوال)
    const PY_BOOL_SET = new Set(['True', 'False', 'None']);
    const PY_CONTROL_SET = new Set([
        'if', 'elif', 'else', 'for', 'while', 'return', 'import', 'from', 'as',
        'try', 'except', 'finally', 'with', 'break', 'continue', 'pass', 'raise', 'yield', 'async', 'await'
    ]);
    const PY_DECL_SET = new Set([
        'def', 'class', 'lambda', 'and', 'or', 'not', 'in', 'is', 'del', 'global', 'nonlocal', 'assert'
    ]);
    sandboxCM.addOverlay({
        token: function(stream) {
            if (stream.match(/[a-zA-Z_]\w*/)) {
                const word = stream.current();
                if (PY_BOOL_SET.has(word)) return "py-bool";
                if (PY_CONTROL_SET.has(word)) return "py-control";
                if (PY_DECL_SET.has(word)) return "py-decl";
                if (/^\s*\(/.test(stream.string.slice(stream.pos))) return "py-call";
                return null;
            }
            stream.next();
            return null;
        }
    });

    window.sandboxCM = sandboxCM;
    sandboxCM.setSize("100%", "100%");

    // الإغلاق التلقائي للأقواس وعلامات التنصيص على الموبايل دون التأثير على التحديد أو المسح
    const bracketPairs = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'" };
    sandboxCM.on('beforeChange', (cm, change) => {
        if (
            isTouchDevice &&
            change.origin === '+input' &&
            change.text &&
            change.text.length === 1 &&
            change.from.line === change.to.line &&
            change.from.ch === change.to.ch
        ) {
            const entered = change.text[0];
            if (entered.length === 1 && bracketPairs[entered]) {
                const closing = bracketPairs[entered];
                const from = change.from;
                const nextChar = cm.getRange(from, { line: from.line, ch: from.ch + 1 });
                if (entered === closing && nextChar === closing) {
                    change.cancel();
                    cm.setCursor({ line: from.line, ch: from.ch + 1 });
                    return;
                }
                change.text = [entered + closing];
                setTimeout(() => {
                    cm.setCursor({ line: from.line, ch: from.ch + 1 });
                }, 0);
            }
        }
    });

    // منظومة اختصارات VS Code الشاملة للكمبيوتر واللابتوب (تعمل مع لوحة المفاتيح الإنجليزية والعربية معاً)
    const cmWrapper = sandboxCM.getWrapperElement();
    cmWrapper.addEventListener('keydown', (e) => {
        const isCtrlOrCmd = e.ctrlKey || e.metaKey;
        const code = e.code || '';
        const key = e.key || '';

        // 1. تهميش / إلغاء تهميش الكود: Ctrl + / (يدعم الإنجليزية والعربية "ظ" و Numpad)
        const isSlash = (code === 'Slash' || code === 'NumpadDivide' || e.keyCode === 191 || e.which === 191 || key === '/' || key === 'ظ' || key === '؟' || key === '÷');
        if (isCtrlOrCmd && !e.altKey && isSlash) {
            e.preventDefault();
            e.stopPropagation();
            toggleCommentCM(sandboxCM);
            return;
        }

        // 2. تكرار السطر لأعلى أو لأسفل: Alt + Shift + ArrowDown / ArrowUp
        const isDown = (code === 'ArrowDown' || key === 'ArrowDown' || key === 'Down');
        const isUp = (code === 'ArrowUp' || key === 'ArrowUp' || key === 'Up');
        if (e.altKey && e.shiftKey && !isCtrlOrCmd && (isDown || isUp)) {
            e.preventDefault();
            e.stopPropagation();
            duplicateLineCM(sandboxCM, isUp);
            return;
        }

        // 3. تحريك السطر لأعلى أو لأسفل: Alt + ArrowDown / ArrowUp
        if (e.altKey && !e.shiftKey && !isCtrlOrCmd && (isDown || isUp)) {
            e.preventDefault();
            e.stopPropagation();
            moveLineCM(sandboxCM, isUp);
            return;
        }

        // 4. حذف السطر بالكامل: Ctrl + Shift + K
        if (isCtrlOrCmd && e.shiftKey && !e.altKey && (code === 'KeyK' || key === 'k' || key === 'K' || key === 'ن')) {
            e.preventDefault();
            e.stopPropagation();
            deleteLineCM(sandboxCM);
            return;
        }

        // 5. تنسيق الكود: Shift + Alt + F
        if (e.shiftKey && e.altKey && !isCtrlOrCmd && (code === 'KeyF' || key === 'f' || key === 'F' || key === 'ب')) {
            e.preventDefault();
            e.stopPropagation();
            formatCodeCM(sandboxCM);
            return;
        }

        // 6. حفظ الكود محلياً: Ctrl + S
        if (isCtrlOrCmd && !e.shiftKey && !e.altKey && (code === 'KeyS' || key === 's' || key === 'S' || key === 'س')) {
            e.preventDefault();
            e.stopPropagation();
            try { localStorage.setItem('shefra_sandbox_code', sandboxCM.getValue()); } catch (_) {}
            return;
        }

        // 7. البحث والاستبدال: Ctrl + F
        if (isCtrlOrCmd && !e.shiftKey && !e.altKey && (code === 'KeyF' || key === 'f' || key === 'F' || key === 'ب')) {
            e.preventDefault();
            e.stopPropagation();
            openFindWidget();
            return;
        }

        // 8. تكبير وتصغير حجم الخط بسرعة أثناء الشرح والتصوير: Ctrl + = / - / 0
        if (isCtrlOrCmd && !e.altKey && (key === '+' || key === '=' || code === 'Equal' || code === 'NumpadAdd')) {
            e.preventDefault();
            e.stopPropagation();
            setEditorFontSize(currentEditorFontSize + 1);
            return;
        }
        if (isCtrlOrCmd && !e.altKey && (key === '-' || code === 'Minus' || code === 'NumpadSubtract')) {
            e.preventDefault();
            e.stopPropagation();
            setEditorFontSize(currentEditorFontSize - 1);
            return;
        }
        if (isCtrlOrCmd && !e.altKey && (key === '0' || code === 'Digit0' || code === 'Numpad0')) {
            e.preventDefault();
            e.stopPropagation();
            setEditorFontSize(15);
            return;
        }

        // 9. دعم التراجع والتقدم وتحديد الكل عند الكتابة بلوحة المفاتيح العربية (Ctrl + ئ / غ / ش)
        if (isCtrlOrCmd && !e.altKey && !e.shiftKey && key === 'ئ') {
            e.preventDefault();
            e.stopPropagation();
            sandboxCM.undo();
            return;
        }
        if (isCtrlOrCmd && !e.altKey && !e.shiftKey && key === 'غ') {
            e.preventDefault();
            e.stopPropagation();
            sandboxCM.redo();
            return;
        }
        if (isCtrlOrCmd && !e.altKey && !e.shiftKey && key === 'ش') {
            e.preventDefault();
            e.stopPropagation();
            sandboxCM.execCommand('selectAll');
            return;
        }
    }, true);

    // حفظ مؤجّل (Debounced) لسرعة كتابة فائقة بدون أي تقطيع
    let cmPersistTimer = null;
    sandboxCM.on('change', () => {
        clearTimeout(cmPersistTimer);
        cmPersistTimer = setTimeout(() => {
            sandboxCM.save();
            try { localStorage.setItem('shefra_sandbox_code', sandboxCM.getValue()); } catch (_) {}
        }, 300);
        updateCursorStatus();
        if (typeof runPythonDiagnostics === 'function') runPythonDiagnostics();
    });

    // تمييز السطر النشط ورقمه بسلاسة مثل VS Code
    let activeLineHandle = null;
    const highlightActiveLine = (cm) => {
        const curLine = cm.getCursor().line;
        const newHandle = cm.getLineHandle(curLine);
        if (activeLineHandle === newHandle) return;
        if (activeLineHandle) {
            cm.removeLineClass(activeLineHandle, 'background', 'cm-active-line-bg');
            cm.removeLineClass(activeLineHandle, 'gutter', 'cm-active-line-gutter');
        }
        if (newHandle) {
            cm.addLineClass(newHandle, 'background', 'cm-active-line-bg');
            cm.addLineClass(newHandle, 'gutter', 'cm-active-line-gutter');
            activeLineHandle = newHandle;
        }
    };
    highlightActiveLine(sandboxCM);

    sandboxCM.on('cursorActivity', (cm) => {
        highlightActiveLine(cm);
        updateCursorStatus();
    });

    // تشغيل الإكمال التلقائي الذكي عند كتابة نقطة أو حروف الدوال والمتغيرات (مع تجاهل التعليقات والنصوص والأرقام العشرية)
    sandboxCM.on('inputRead', (cm, change) => {
        if (change.origin === '+input' && change.text && change.text[0]) {
            const text = change.text[0];
            if (text === '.' || (!isTouchDevice && /^[a-zA-Z_]$/.test(text))) {
                setTimeout(() => {
                    const cur = cm.getCursor();
                    const tok = cm.getTokenAt(cur);
                    if (tok && (tok.type === 'comment' || tok.type === 'string')) return;
                    const lineUntilCur = cm.getLine(cur.line).slice(0, cur.ch);
                    if (text === '.' && /(?:^|[^\w.)\]}"'])\d+\.$/.test(lineUntilCur)) return;
                    if (text === '.' || !cm.state.completionActive) {
                        cm.showHint({ completeSingle: false });
                    }
                }, 50);
            }
        }
    });

    // تفعيل كروت الشرح والتلميحات عند تحريك الفأرة فوق الدوال والميثودات
    initHoverTooltips(sandboxCM);

    setSandboxCursorAfterPrint();
}

// وضع مؤشر الكتابة في بداية السطر التالي بعد أمر print مباشرة
function setSandboxCursorAfterPrint() {
    if (sandboxCM) {
        const val = sandboxCM.getValue();
        const lines = val.split('\n');
        let targetLine = -1;
        for (let i = 0; i < lines.length; i++) {
            if (lines[i].includes('print(') || lines[i].includes('print (')) {
                targetLine = i + 1;
                break;
            }
        }
        if (targetLine !== -1) {
            if (targetLine >= lines.length) {
                sandboxCM.replaceRange('\n', { line: lines.length - 1, ch: lines[lines.length - 1].length });
            }
            sandboxCM.setCursor({ line: targetLine, ch: 0 });
        } else {
            sandboxCM.setCursor({ line: lines.length, ch: 0 });
        }
        sandboxCM.focus();
    } else if (sandboxCodeEditor) {
        const val = sandboxCodeEditor.value;
        const printIdx = val.indexOf('print(');
        if (printIdx !== -1) {
            const newlineIdx = val.indexOf('\n', printIdx);
            if (newlineIdx !== -1) {
                const targetPos = newlineIdx + 1;
                sandboxCodeEditor.setSelectionRange(targetPos, targetPos);
            }
        }
        sandboxCodeEditor.focus();
    }
}

function openSandboxModal() {
    if (sandboxModal) {
        sandboxModal.classList.add('show');
        document.body.style.overflow = 'hidden';
        ensureSkulptLoaded().catch(() => {});
        initSandboxCodeMirror();
        updateSandboxHighlight();
        
        setTimeout(() => {
            if (sandboxCM) {
                sandboxCM.refresh();
            }
            setSandboxCursorAfterPrint();
            updateCursorStatus();
        }, 80);
    }
}

function closeSandboxModal() {
    exitSandboxFullscreen();
    if (sandboxModal) {
        sandboxModal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

// =========================================================
// وضع ملء الشاشة النظيف للمحرر والترمنال فقط (أسلوب يوتيوب - الخروج بـ Esc)
// =========================================================
const sandboxFullscreenBtn = document.getElementById('sandbox-fullscreen-btn');
const sandboxGridEl = document.getElementById('sandbox-grid');

function enterSandboxFullscreen() {
    if (!sandboxGridEl) return;
    const reqFs = sandboxGridEl.requestFullscreen ||
        sandboxGridEl.webkitRequestFullscreen ||
        sandboxGridEl.mozRequestFullScreen ||
        sandboxGridEl.msRequestFullscreen;

    if (reqFs) {
        try {
            const result = reqFs.call(sandboxGridEl);
            if (result && typeof result.catch === 'function') {
                result.catch(() => {
                    sandboxGridEl.classList.add('sandbox-pseudo-fullscreen');
                    if (window.sandboxCM) {
                        setTimeout(() => { window.sandboxCM.refresh(); window.sandboxCM.focus(); }, 60);
                    }
                });
            }
        } catch (_) {
            sandboxGridEl.classList.add('sandbox-pseudo-fullscreen');
        }
    } else {
        sandboxGridEl.classList.add('sandbox-pseudo-fullscreen');
    }

    if (window.sandboxCM) {
        setTimeout(() => {
            window.sandboxCM.refresh();
            window.sandboxCM.focus();
        }, 80);
    }
}

function exitSandboxFullscreen() {
    if (sandboxGridEl) {
        sandboxGridEl.classList.remove('sandbox-pseudo-fullscreen');
    }
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) {
        const exitFs = document.exitFullscreen || document.webkitExitFullscreen;
        if (exitFs) {
            try { exitFs.call(document); } catch (_) {}
        }
    }
    if (window.sandboxCM) {
        setTimeout(() => window.sandboxCM.refresh(), 60);
    }
}

if (sandboxFullscreenBtn) {
    sandboxFullscreenBtn.addEventListener('click', (e) => {
        e.preventDefault();
        enterSandboxFullscreen();
    });
}

const onSandboxFullscreenChange = () => {
    if (window.sandboxCM) {
        setTimeout(() => {
            window.sandboxCM.refresh();
            if (document.fullscreenElement === sandboxGridEl || document.webkitFullscreenElement === sandboxGridEl) {
                window.sandboxCM.focus();
            }
        }, 60);
    }
};
document.addEventListener('fullscreenchange', onSandboxFullscreenChange);
document.addEventListener('webkitfullscreenchange', onSandboxFullscreenChange);

// =========================================================
// فاصل السحب المرن (60fps) لتغيير عرض المحرر والترمنال بحرية
// =========================================================
const sandboxSplitResizer = document.getElementById('sandbox-split-resizer');
if (sandboxSplitResizer && sandboxGridEl) {
    let isSplitDragging = false;
    let splitRaf = null;

    const applySplitRatio = (clientX) => {
        const rect = sandboxGridEl.getBoundingClientRect();
        if (rect.width <= 0) return;
        const relX = clientX - rect.left;
        const pct = Math.min(78, Math.max(25, (relX / rect.width) * 100));
        sandboxGridEl.style.gridTemplateColumns = `minmax(240px, ${pct.toFixed(2)}%) 8px minmax(200px, ${(100 - pct).toFixed(2)}%)`;
        if (window.sandboxCM) window.sandboxCM.refresh();
    };

    sandboxSplitResizer.addEventListener('pointerdown', (e) => {
        if (window.innerWidth <= 992) return;
        isSplitDragging = true;
        sandboxSplitResizer.classList.add('is-dragging');
        document.body.style.cursor = 'col-resize';
        document.body.style.userSelect = 'none';
        try { sandboxSplitResizer.setPointerCapture(e.pointerId); } catch (_) {}
    });

    sandboxSplitResizer.addEventListener('pointermove', (e) => {
        if (!isSplitDragging) return;
        if (splitRaf) cancelAnimationFrame(splitRaf);
        const cx = e.clientX;
        splitRaf = requestAnimationFrame(() => applySplitRatio(cx));
    });

    const endSplitDrag = (e) => {
        if (!isSplitDragging) return;
        isSplitDragging = false;
        sandboxSplitResizer.classList.remove('is-dragging');
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        try { sandboxSplitResizer.releasePointerCapture(e.pointerId); } catch (_) {}
        if (window.sandboxCM) window.sandboxCM.refresh();
    };

    sandboxSplitResizer.addEventListener('pointerup', endSplitDrag);
    sandboxSplitResizer.addEventListener('pointercancel', endSplitDrag);

    // النقر المزدوج يعيد التوزيع المتساوي 50 / 50
    sandboxSplitResizer.addEventListener('dblclick', () => {
        sandboxGridEl.style.gridTemplateColumns = '';
        if (window.sandboxCM) window.sandboxCM.refresh();
    });
}

if (openSandboxHeroBtn) openSandboxHeroBtn.addEventListener('click', openSandboxModal);
if (navSandboxLink) navSandboxLink.addEventListener('click', (e) => { e.preventDefault(); openSandboxModal(); });
const headerCodeEditorBtn = document.getElementById('header-code-editor-btn');
if (headerCodeEditorBtn) headerCodeEditorBtn.addEventListener('click', (e) => { e.preventDefault(); openSandboxModal(); });
const mobileCodeBtn = document.getElementById('mobile-code-btn');
if (mobileCodeBtn) mobileCodeBtn.addEventListener('click', (e) => { e.preventDefault(); openSandboxModal(); });
if (closeSandboxModalBtn) closeSandboxModalBtn.addEventListener('click', closeSandboxModal);
if (sandboxBackBtn) sandboxBackBtn.addEventListener('click', closeSandboxModal);

// التحكم في تبويبات الهاتف لمحرر الأكواد والشاشة الطرفية
const tabBtnEditor = document.getElementById('tab-btn-editor');
const tabBtnOutput = document.getElementById('tab-btn-output');
const sandboxEditorPanel = document.getElementById('sandbox-editor-panel');
const sandboxOutputPanel = document.getElementById('sandbox-output-panel');

function switchMobileTab(tabName) {
    if (tabName === 'output') {
        if (tabBtnOutput) tabBtnOutput.classList.add('active');
        if (tabBtnEditor) tabBtnEditor.classList.remove('active');
        if (sandboxOutputPanel) sandboxOutputPanel.classList.add('active-mobile-panel');
        if (sandboxEditorPanel) sandboxEditorPanel.classList.remove('active-mobile-panel');
    } else {
        if (tabBtnEditor) tabBtnEditor.classList.add('active');
        if (tabBtnOutput) tabBtnOutput.classList.remove('active');
        if (sandboxEditorPanel) sandboxEditorPanel.classList.add('active-mobile-panel');
        if (sandboxOutputPanel) sandboxOutputPanel.classList.remove('active-mobile-panel');
        if (sandboxCM) {
            sandboxCM.refresh();
            sandboxCM.focus();
        } else if (sandboxCodeEditor) {
            sandboxCodeEditor.focus();
        }
    }
}

if (tabBtnEditor) tabBtnEditor.addEventListener('click', () => switchMobileTab('editor'));
if (tabBtnOutput) tabBtnOutput.addEventListener('click', () => switchMobileTab('output'));

// Initial highlight on load
updateSandboxHighlight();

if (clearSandboxOutputBtn && sandboxTerminalOutput) {
    clearSandboxOutputBtn.addEventListener('click', () => {
        if (typeof activeTerminalInputResolver === 'function' && activeTerminalInputResolver) {
            activeTerminalInputResolver('');
            activeTerminalInputResolver = null;
        }
        sandboxTerminalOutput.innerHTML = '<span class="term-placeholder">تم مسح المخرجات. اضغط على تشغيل الكود للبدء من جديد...</span>';
        if (sandboxRunBtn) {
            sandboxRunBtn.innerHTML = '<i class="fa-solid fa-play"></i> تشغيل الكود';
        }
    });
}

if (sandboxClearBtn && sandboxCodeEditor) {
    sandboxClearBtn.addEventListener('click', () => {
        if (sandboxCM) {
            sandboxCM.setValue('');
            sandboxCM.focus();
        } else {
            sandboxCodeEditor.value = '';
        }
        updateSandboxHighlight();
    });
}

if (sandboxCopyBtn && sandboxCodeEditor) {
    sandboxCopyBtn.addEventListener('click', () => {
        const code = sandboxCM ? sandboxCM.getValue() : (sandboxCodeEditor.value || '');
        navigator.clipboard.writeText(code).then(() => {
            const orig = sandboxCopyBtn.innerHTML;
            sandboxCopyBtn.innerHTML = '<i class="fa-solid fa-check"></i> تم النسخ!';
            setTimeout(() => sandboxCopyBtn.innerHTML = orig, 2000);
        });
    });
}

if (sandboxDownloadBtn && sandboxCodeEditor) {
    sandboxDownloadBtn.addEventListener('click', () => {
        const code = sandboxCM ? sandboxCM.getValue() : (sandboxCodeEditor.value || '');
        const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'ShiFra.py';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    });
}

// تشغيل الكود في مختبر بايثون
if (sandboxRunBtn && sandboxCodeEditor && sandboxTerminalOutput) {
    sandboxRunBtn.addEventListener('click', async () => {
        const code = sandboxCM ? sandboxCM.getValue() : (sandboxCodeEditor.value || '');
        if (!code.trim()) return;

        if (window.innerWidth <= 768 && typeof switchMobileTab === 'function') {
            switchMobileTab('output');
        }

        const origHtml = sandboxRunBtn.innerHTML;
        sandboxRunBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري التشغيل...';

        try {
            await runPythonSmart(code, sandboxTerminalOutput, sandboxRunBtn, origHtml);
        } catch (err) {
            renderTerminalError(sandboxTerminalOutput, err, code);
        } finally {
            sandboxRunBtn.innerHTML = origHtml;
        }
    });
}

// Download Infographic Image
if (downloadInfographicBtn) {
    downloadInfographicBtn.addEventListener('click', async () => {
        // Check IndexedDB or localStorage first
        const localDataUrl = (await getInfographicFromDB(currentLessonId)) || localStorage.getItem(`cipher_infographic_${currentLessonId}`);
        if (localDataUrl) {
            const a = document.createElement('a');
            a.href = localDataUrl;
            a.download = `shefra-lesson-${currentLessonId}-infographic.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            return;
        }

        try {
            // Prefer lightweight WebP (280KB) or fallback to PNG (2.4MB)
            let response = await fetch(`infographics/${currentLessonId}.webp?t=` + Date.now());
            let fileExt = 'webp';
            if (!response.ok) {
                response = await fetch(currentLessonInfographic + '?t=' + Date.now());
                fileExt = 'png';
            }
            if (!response.ok) {
                alert('لم يتم رفع ورقة إنفوجراف لهذه الحلقة بعد.');
                return;
            }
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `shefra-lesson-${currentLessonId}-infographic.${fileExt}`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        } catch (err) {
            alert('لم يتم رفع ورقة إنفوجراف لهذه الحلقة بعد.');
        }
    });
}

// Ghost Pre-buffering YouTube Player (Zero-Latency Instant Start)
const heroLitePlayer = document.getElementById('hero-lite-player');
if (heroLitePlayer) {
    const videoId = heroLitePlayer.getAttribute('data-video-id') || 'yPfdOEcOVS4';
    const playlistId = heroLitePlayer.getAttribute('data-playlist-id') || 'PLbpQ4L8JuH6Kdc4j_1gKk2o-WWd0lCqpA';
    const embedQuery = 'enablejsapi=1&rel=0';
    const playlistCard = document.getElementById('hero-playlist-card');
    const playlistCardClose = document.getElementById('hero-playlist-card-close');
    const playlistCardLink = document.getElementById('hero-playlist-card-link');
    const playlistCtaBtn = document.getElementById('hero-playlist-cta');
    const playlistTopBar = document.getElementById('hero-playlist-top-bar');
    let ghostIframe = null;
    let isGhostLoaded = false;

    const showPlaylistCard = (visible) => {
        heroLitePlayer.classList.toggle('is-ended', visible);
        if (playlistCard) playlistCard.setAttribute('aria-hidden', visible ? 'false' : 'true');
    };

    if (playlistCardClose) {
        playlistCardClose.addEventListener('click', (e) => {
            e.stopPropagation();
            showPlaylistCard(false);
        });
    }

    const trackPlaylistNav = (source) => {
        if (typeof window.trackCampaignEvent === 'function') {
            window.trackCampaignEvent('open_python_playlist', { source, playlist_id: playlistId });
        }
    };

    if (playlistCardLink) {
        playlistCardLink.addEventListener('click', (e) => {
            e.stopPropagation();
            trackPlaylistNav('hero_end_card');
        });
    }
    if (playlistCtaBtn) {
        playlistCtaBtn.addEventListener('click', () => trackPlaylistNav('hero_below_button'));
    }
    if (playlistTopBar) {
        playlistTopBar.addEventListener('click', () => trackPlaylistNav('hero_top_bar'));
    }

    window.addEventListener('message', (event) => {
        if (!ghostIframe || event.source !== ghostIframe.contentWindow) return;
        let payload = event.data;
        if (typeof payload === 'string') {
            try { payload = JSON.parse(payload); } catch { return; }
        }
        if (!payload || typeof payload !== 'object') return;
        if (payload.event === 'onStateChange') {
            if (payload.info === 0) showPlaylistCard(true);
            else if (payload.info === 1) showPlaylistCard(false);
        }
    });

    // Silent background pre-buffering while visitor reads the title & intro
    const initGhostIframe = () => {
        if (ghostIframe) return;
        ghostIframe = document.createElement('iframe');
        ghostIframe.className = 'ghost-iframe';
        ghostIframe.setAttribute('src', `https://www.youtube.com/embed/${videoId}?${embedQuery}`);
        ghostIframe.setAttribute('title', 'شيفرة - تعلم لغة بايثون');
        ghostIframe.setAttribute('frameborder', '0');
        ghostIframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        ghostIframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        ghostIframe.setAttribute('allowfullscreen', 'true');
        ghostIframe.onload = () => {
            isGhostLoaded = true;
            try {
                ghostIframe.contentWindow.postMessage('{"event":"listening","id":"hero-yt-player"}', '*');
            } catch (e) {}
        };
        heroLitePlayer.appendChild(ghostIframe);
    };

    // Start silent pre-buffering 600ms after initial render
    if ('requestIdleCallback' in window) {
        requestIdleCallback(() => setTimeout(initGhostIframe, 600));
    } else {
        setTimeout(initGhostIframe, 800);
    }

    // Also trigger immediately if user moves mouse near the video area before timer
    heroLitePlayer.addEventListener('pointerenter', initGhostIframe, { once: true });
    heroLitePlayer.addEventListener('touchstart', initGhostIframe, { once: true, passive: true });

    heroLitePlayer.addEventListener('click', (e) => {
        if (e.target.closest('.hero-playlist-card')) return;
        heroLitePlayer.classList.add('is-active');
        showPlaylistCard(false);

        if (typeof window.trackCampaignEvent === 'function') {
            window.trackCampaignEvent('play_hero_video', { video_id: videoId });
        }

        if (ghostIframe && isGhostLoaded) {
            // Instant zero-delay start via postMessage API
            try {
                ghostIframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
            } catch (e) {}
        } else if (ghostIframe) {
            // If still loading, force autoplay URL
            ghostIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&${embedQuery}`;
        } else {
            // Fallback
            initGhostIframe();
            ghostIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&${embedQuery}`;
        }
    });

    // Predictive Pre-warm Lesson 1 during idle time (the most visited lesson)
    setTimeout(() => {
        const lesson1 = lessons.find(l => l.id === 1);
        if (lesson1) {
            const link = document.createElement('link');
            link.rel = 'preconnect';
            link.href = `https://www.youtube.com/embed/${lesson1.videoId}`;
            document.head.appendChild(link);
        }
    }, 2000);
}
