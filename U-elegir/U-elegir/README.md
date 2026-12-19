# U-elegir

## الدليل بالعربية

### 1. نظرة عامة

U-elegir موقع للجوال يعمل كتطبيق، لمشاهدة يوتيوب بهدوء: بحث أو لصق رابط، ومشغّل بلا تعليقات ولا اقتراحات جانبية، وفلاتر تتحكم فيها أنت. هو أداة لتنظيم الواجهة، وليس أداة لكسر قيود يوتيوب أو حجب الإعلانات.

(لقطة شاشة: الشاشة الرئيسية بعد إضافة الاقتراحات، يظهر فيها شريط البحث وبطاقات الفيديو وشريط التنقل السفلي)

### 2. التشغيل والتثبيت كتطبيق

على جهازك: شغّل `python -m http.server 8000` داخل المجلد، ثم افتح `http://localhost:8000`. فتح `index.html` مباشرة من الملفات لا يشغّل الفيديو.

للنشر على GitHub Pages: ارفع الملفات إلى المستودع، ثم Settings ثم Pages، واختر الفرع `main`.

لتثبيته على الجوال: افتح الرابط في المتصفح، ثم اختر «إضافة إلى الشاشة الرئيسية» من قائمة المتصفح.

(لقطة شاشة: صفحة إعدادات GitHub Pages بعد اختيار الفرع)

(لقطة شاشة: قائمة المتصفح على الجوال يظهر فيها خيار «إضافة إلى الشاشة الرئيسية»)

(لقطة شاشة: أيقونة U-elegir على الشاشة الرئيسية للجوال)

### 3. الحصول على مفتاح API

المفتاح مطلوب للبحث والاقتراحات. لصق الرابط يعمل بدونه.

1. افتح Google Cloud Console وأنشئ مشروعًا.
2. فعّل YouTube Data API v3.
3. أنشئ API key، وقيّده على رابط موقعك وعلى هذه الخدمة فقط.
4. الصق المفتاح في الإعدادات داخل التطبيق ثم اضغط «حفظ».

يُحفظ المفتاح في متصفحك فقط، ولا يدخل في ملف التصدير. لا تكتبه في الكود.

(لقطة شاشة: إنشاء مشروع جديد في Google Cloud Console)

(لقطة شاشة: صفحة YouTube Data API v3 والزر «تفعيل»)

(لقطة شاشة: صفحة Credentials بعد إنشاء المفتاح، مع إخفاء قيمته)

(لقطة شاشة: خيارات تقييد المفتاح بالموقع والخدمة)

(لقطة شاشة: حقل المفتاح في إعدادات التطبيق)

### 4. البحث ولصق الرابط

اكتب كلمة البحث، واختر النوع بجانب الحقل: فيديو أو قناة أو قائمة تشغيل. عند اختيار قناة أو قائمة تظهر مقاطعها. وإذا لصقت رابط فيديو يفتح المشغّل مباشرة دون المرور بالنتائج.

(لقطة شاشة: نتائج بحث عن فيديو)

(لقطة شاشة: اختيار نوع البحث «قناة» وظهور نتائجها)

(لقطة شاشة: لصق رابط فيديو في حقل البحث)

### 5. شاشة المشاهدة

يعرض المشغّل الفيديو فقط. تحته أزرار حجب القناة، وإضافتها للقائمة المسموح بها أو لمصادر الاقتراحات، ومؤقت للجلسة، ومساحة لملاحظاتك بدل التعليقات. بعد انتهاء المقطع يظهر زر «أعد التشغيل» ولا تظهر مقاطع مقترحة من يوتيوب.

(لقطة شاشة: المشغّل مع الأزرار ومربع الملاحظات)

(لقطة شاشة: اختيار مؤقت الجلسة)

(لقطة شاشة: الشاشة بعد انتهاء المقطع مع زر «أعد التشغيل»)

### 6. الفلاتر

- **حجب قناة:** من زر «احجب القناة» تحت المقطع. تختفي القناة من النتائج والاقتراحات، وتُلغى من الإعدادات.
- **القائمة المسموح بها:** أضف قنوات، ثم فعّل «اعرض القنوات المسموح بها فقط». لا تؤثر إذا كانت القائمة فارغة.
- **حجب الموسيقى:** يعتمد على تصنيف يوتيوب وكلمات العنوان، فهو تقريبي.
- **أقل مدة للمقطع:** تستبعد المقاطع القصيرة ومنها الشورتس.

(لقطة شاشة: قسم الخيارات في الإعدادات)

(لقطة شاشة: قائمة القنوات المحجوبة والمسموح بها)

### 7. الاقتراحات

الاقتراحات تأتي من مصادرك أنت لا من خوارزمية يوتيوب: قنوات تختارها، وكلمات مفتاحية. أضف قناة من الزر تحت المقطع أو من معرّفها (يبدأ بـ UC) في الإعدادات. تظهر الاقتراحات في الرئيسية وتحت المقطع، ويمكن إيقاف كل واحد منهما، وتتحدث كل 6 ساعات.

(لقطة شاشة: إضافة كلمة مفتاحية ومعرّف قناة في الإعدادات)

(لقطة شاشة: الاقتراحات تحت المقطع)

### 8. السجل والنية والحد اليومي

يحفظ السجل ما شاهدته على جهازك فقط، ويمكنك إيقافه أو مسحه. خيار «اسألني عن نيتي» يعرض سؤالًا قبل كل مقطع. والحد اليومي يوقف المشاهدة عند بلوغ المدة التي تختارها.

(لقطة شاشة: صفحة السجل)

(لقطة شاشة: نافذة «ماذا تريد أن تشاهد أو تتعلم؟»)

(لقطة شاشة: رسالة بلوغ الحد اليومي)

### 9. المظهر

- **زر الوضع:** الدائرة الكاملة للوضع النهاري، ونصف الدائرة للوضع الليلي.
- **الثيم:** كلاسيكي (أبيض وأسود) أو هادئ. اختيار ثيم يمسح تعديلاتك اللونية ويطبّقه كاملًا.
- **الألوان:** اختر لون الخلفية والأزرار والنص، ولكل من الوضعين النهاري والليلي ألوانه.
- **صورة الخلفية:** ارفع صورة أو GIF متحرك من جهازك (حتى 6 ميغابايت للـ GIF). يمكنك ضبط وضوح الواجهة فوقها لتبقى النصوص مقروءة.
- **شكل الأزرار:** دائري أو منحنٍ أو بسيط، مع خيار أيقونات في شريط التنقل.

(لقطة شاشة: قسم المظهر في الإعدادات)

(لقطة شاشة: التطبيق بالثيم الهادئ)

(لقطة شاشة: التطبيق بصورة خلفية)

(لقطة شاشة: التطبيق بخلفية GIF متحركة)

(لقطة شاشة: شكل الأزرار «دائري» مقابل «بسيط»)

### 10. اللغة

العربية والإسبانية، وتُغيَّر من الإعدادات. تتبدل النصوص واتجاه الصفحة معًا. نصوص التطبيق كلها في `sprachSchatz.js`.

(لقطة شاشة: التطبيق باللغة الإسبانية)

### 11. النسخة الاحتياطية

زر «تصدير الإعدادات» يحفظ ملف JSON فيه الفلاتر والقوائم والألوان والملاحظات وصورة الخلفية، ولا يشمل مفتاح API ولا السجل. «استيراد الإعدادات» يعيدها على أي جهاز.

(لقطة شاشة: أزرار التصدير والاستيراد)

### 12. تحويله إلى APK

بعد نشر الموقع على رابط HTTPS: افتح pwabuilder.com والصق الرابط، ثم اختر Android وحمّل الحزمة ووقّعها بمفتاحك. والبديل أداة Bubblewrap: `npx @bubblewrap/cli init --manifest=<رابط manifest.json>`.

(لقطة شاشة: نتيجة تحليل الموقع في PWABuilder)

(لقطة شاشة: خيارات حزمة Android)

### 13. ملاحظات

- كل بحث يستهلك نحو 101 وحدة من حصتك اليومية، أي قرابة 99 بحثًا. الاقتراحات من القنوات رخيصة، وكلمات الاقتراحات تستهلك مثل البحث.
- إعلانات يوتيوب قد تظهر داخل المشغّل ولا يحجبها التطبيق.
- الحد اليومي يحسب وقت التشغيل الفعلي داخل التطبيق فقط.

---

## Guía en español

### 1. Descripción general

U-elegir es una web para el móvil que funciona como una app, para ver YouTube con calma: búsqueda o enlace pegado, un reproductor sin comentarios ni sugerencias laterales, y filtros que controlas tú. Es una herramienta para ordenar la interfaz, no para saltarse las restricciones de YouTube ni bloquear sus anuncios.

(Captura de pantalla: la pantalla de inicio con sugerencias, con la barra de búsqueda, las tarjetas de video y la barra de navegación inferior)

### 2. Ejecución e instalación como app

En tu equipo: ejecuta `python -m http.server 8000` dentro de la carpeta y abre `http://localhost:8000`. Si abres `index.html` directamente desde los archivos, el video no se reproduce.

Para publicarlo en GitHub Pages: sube los archivos al repositorio, ve a Settings, luego Pages, y elige la rama `main`.

Para instalarlo en el móvil: abre el enlace en el navegador y elige «Añadir a la pantalla de inicio» en el menú.

(Captura de pantalla: la página de ajustes de GitHub Pages con la rama elegida)

(Captura de pantalla: el menú del navegador en el móvil con la opción «Añadir a la pantalla de inicio»)

(Captura de pantalla: el icono de U-elegir en la pantalla de inicio del móvil)

### 3. Obtener la clave de API

La clave es necesaria para la búsqueda y las sugerencias. Pegar un enlace funciona sin ella.

1. Abre Google Cloud Console y crea un proyecto.
2. Activa YouTube Data API v3.
3. Crea una API key y restríngela a la dirección de tu web y a este servicio.
4. Pega la clave en Ajustes dentro de la app y pulsa «Guardar».

La clave se guarda solo en tu navegador y no entra en el archivo de exportación. No la escribas en el código.

(Captura de pantalla: crear un proyecto nuevo en Google Cloud Console)

(Captura de pantalla: la página de YouTube Data API v3 con el botón «Activar»)

(Captura de pantalla: la página Credentials tras crear la clave, con el valor oculto)

(Captura de pantalla: las opciones para restringir la clave por sitio y por servicio)

(Captura de pantalla: el campo de la clave en los ajustes de la app)

### 4. Búsqueda y enlaces

Escribe lo que buscas y elige el tipo junto al campo: video, canal o lista de reproducción. Al elegir canal o lista se muestran sus videos. Si pegas el enlace de un video, el reproductor se abre directamente sin pasar por los resultados.

(Captura de pantalla: resultados de una búsqueda de video)

(Captura de pantalla: el tipo de búsqueda «Canal» y sus resultados)

(Captura de pantalla: un enlace de video pegado en el campo de búsqueda)

### 5. Pantalla de reproducción

El reproductor muestra solo el video. Debajo hay botones para bloquear el canal, añadirlo a la lista permitida o a las fuentes de sugerencias, un temporizador de sesión y un espacio para tus notas en lugar de los comentarios. Al terminar el video aparece el botón «Reproducir de nuevo» y no se muestran videos sugeridos por YouTube.

(Captura de pantalla: el reproductor con los botones y el cuadro de notas)

(Captura de pantalla: la selección del temporizador de sesión)

(Captura de pantalla: la pantalla al terminar el video con el botón «Reproducir de nuevo»)

### 6. Filtros

- **Bloquear un canal:** con el botón «Bloquear canal» bajo el video. El canal desaparece de los resultados y las sugerencias, y se desbloquea desde Ajustes.
- **Lista permitida:** añade canales y activa «Mostrar solo canales permitidos». No tiene efecto si la lista está vacía.
- **Bloquear música:** se basa en la categoría de YouTube y en palabras del título, así que es aproximado.
- **Duración mínima:** descarta los videos cortos, incluidos los Shorts.

(Captura de pantalla: la sección Opciones en Ajustes)

(Captura de pantalla: las listas de canales bloqueados y permitidos)

### 7. Sugerencias

Las sugerencias salen de tus propias fuentes, no del algoritmo de YouTube: canales que eliges y palabras clave. Añade un canal desde el botón bajo el video o con su ID (empieza por UC) en Ajustes. Las sugerencias aparecen en el inicio y bajo el video, cada una se puede desactivar, y se actualizan cada 6 horas.

(Captura de pantalla: añadir una palabra clave y un ID de canal en Ajustes)

(Captura de pantalla: las sugerencias bajo el video)

### 8. Historial, intención y límite diario

El historial guarda lo que viste solo en tu dispositivo, y puedes desactivarlo o borrarlo. La opción «Preguntarme mi intención» muestra una pregunta antes de cada video. El límite diario detiene la reproducción al alcanzar el tiempo que elijas.

(Captura de pantalla: la página del historial)

(Captura de pantalla: la ventana «¿Qué quieres ver o aprender?»)

(Captura de pantalla: el mensaje de límite diario alcanzado)

### 9. Apariencia

- **Botón de modo:** el círculo completo es el modo claro y el medio círculo es el modo oscuro.
- **Tema:** Clásico (blanco y negro) o Tranquilo. Elegir un tema borra tus cambios de color y lo aplica completo.
- **Colores:** elige el color de fondo, de botones y de texto, con colores propios para el modo claro y el oscuro.
- **Imagen de fondo:** sube una imagen o un GIF animado desde tu dispositivo (hasta 6 MB para un GIF). Puedes ajustar la opacidad de la interfaz sobre la imagen para que el texto se lea bien.
- **Forma de los botones:** redondos, curvos o sencillos, con la opción de iconos en la barra de navegación.

(Captura de pantalla: la sección Apariencia en Ajustes)

(Captura de pantalla: la app con el tema Tranquilo)

(Captura de pantalla: la app con una imagen de fondo)

(Captura de pantalla: la app con un GIF animado de fondo)

(Captura de pantalla: botones «Redondos» frente a «Sencillos»)

### 10. Idioma

Árabe y español, desde Ajustes. Cambian a la vez los textos y la dirección de la página. Todos los textos de la app están en `sprachSchatz.js`.

(Captura de pantalla: la app en español)

### 11. Copia de seguridad

«Exportar ajustes» guarda un archivo JSON con los filtros, las listas, los colores, las notas y la imagen de fondo; no incluye la clave de API ni el historial. «Importar ajustes» los restaura en cualquier dispositivo.

(Captura de pantalla: los botones de exportar e importar)

### 12. Convertirlo en APK

Con la web publicada en una dirección HTTPS: abre pwabuilder.com y pega la dirección, elige Android, descarga el paquete y fírmalo con tu propia clave. La alternativa es Bubblewrap: `npx @bubblewrap/cli init --manifest=<enlace a manifest.json>`.

(Captura de pantalla: el resultado del análisis en PWABuilder)

(Captura de pantalla: las opciones del paquete de Android)

### 13. Notas

- Cada búsqueda consume unas 101 unidades de tu cuota diaria, es decir, unas 99 búsquedas. Las sugerencias desde canales son baratas, y las palabras clave consumen como una búsqueda.
- Los anuncios de YouTube pueden aparecer dentro del reproductor y la app no los bloquea.
- El límite diario cuenta solo el tiempo de reproducción dentro de la app.
