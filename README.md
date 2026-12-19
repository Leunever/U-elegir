

### 1. ما هو U-elegir؟

موقع للجوال يعمل كتطبيق، لمشاهدة يوتيوب بدون ما يجيب لك الصداع وسدت النفس: بحث أو لصق رابط، ومشغّل بلا تعليقات ولا اقتراحات جانبية، وفلاتر تتحكم فيها أنت. هو أداة لتنظيم الواجهة، وليس أداة لكسر قيود يوتيوب أو حجب الإعلانات.

(لقطة شاشة: الشاشة الرئيسية بعد إضافة الاقتراحات، يظهر فيها شريط البحث وبطاقات الفيديو وشريط التنقل السفلي)

### 2. فتح التطبيق وتثبيته

افتح رابط التطبيق في متصفح جوالك وسيعمل مباشرة. ولتستخدمه كتطبيق مستقل:

- **أندرويد:** من قائمة المتصفح اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».
- **آيفون:** من متصفح Safari اضغط زر المشاركة، ثم «إضافة إلى الشاشة الرئيسية».



### 3. الحصول على مفتاح API

المفتاح مطلوب للبحث والاقتراحات، ومجاني ضمن حصة يومية. لصق رابط الفيديو يعمل بدونه.

1. افتح Google Cloud Console وأنشئ مشروعًا.
2. فعّل YouTube Data API v3.
3. أنشئ API key، وقيّده على رابط التطبيق وعلى هذه الخدمة فقط.
4. الصق المفتاح في الإعدادات داخل التطبيق ثم اضغط «حفظ».

يُحفظ المفتاح في متصفحك فقط، ولا يدخل في ملف التصدير. لا تشاركه مع أحد.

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


زر «تصدير الإعدادات» يحفظ ملف JSON فيه الفلاتر والقوائم والألوان والملاحظات وصورة الخلفية، ولا يشمل مفتاح API ولا السجل. «استيراد الإعدادات» يعيدها على أي جهاز.

(لقطة شاشة: أزرار التصدير والاستيراد)


إذا أردت حفظه على جوالك كملف تطبيق بدل التثبيت من المتصفح:

1. افتح pwabuilder.com والصق رابط التطبيق ثم اضغط «Start».
2. اضغط «Package for stores»، ثم «Generate Package» في قسم Android.
3. اختر خيار التوقيع «New» لينشئ لك مفتاح توقيع داخل الملف المحمّل، ثم اضغط «Download Package». احتفظ بمفتاح التوقيع وكلمة مروره في مكان آمن، فستحتاجهما لأي تحديث لاحق للـ APK.
4. فك ضغط الملف المحمّل وانسخ ملف `.apk` إلى جوالك.
5. اسمح للمتصفح أو لمدير الملفات بـ «تثبيت تطبيقات من مصادر غير معروفة»، ثم افتح الملف واضغط «تثبيت».

التطبيق الناتج يفتح الموقع نفسه، فتصله تحديثات الواجهة دون إعادة تثبيت. وقد يظهر شريط عنوان المتصفح في أعلاه، لأن ربط التطبيق بالموقع (Digital Asset Links) خطوة اختيارية، ولا يؤثر ذلك على عمله.

(لقطة شاشة: الصفحة الرئيسية في PWABuilder بعد لصق الرابط)

(لقطة شاشة: صفحة «Package for stores» وزر «Generate Package» في قسم Android)

(لقطة شاشة: خيارات الحزمة مع اختيار التوقيع «New»)

(لقطة شاشة: محتوى الملف المحمّل ويظهر فيه ملف apk)

(لقطة شاشة: رسالة السماح بتثبيت التطبيقات من مصادر غير معروفة)

(لقطة شاشة: التطبيق بعد تثبيت الـ APK على الجوال)

### 13. ملاحظات

- كل بحث يستهلك نحو 101 وحدة من حصتك اليومية، أي قرابة 99 بحثًا. الاقتراحات من القنوات رخيصة، وكلمات الاقتراحات تستهلك مثل البحث.
- إعلانات يوتيوب قد تظهر داخل المشغّل ولا يحجبها التطبيق.
- الحد اليومي يحسب وقت التشغيل الفعلي داخل التطبيق فقط.

---

## Guía en español

### 1. ¿Qué es U-elegir?

Una web para el móvil que funciona como una app, para ver YouTube sin que te dé el dolor de cabeza ni el hartazgo de cada día: búsqueda o enlace pegado, un reproductor sin comentarios ni sugerencias laterales, y filtros que controlas tú. Es una herramienta para ordenar la interfaz, no para saltarse las restricciones de YouTube ni bloquear sus anuncios.

(Captura de pantalla: la pantalla de inicio con sugerencias, con la barra de búsqueda, las tarjetas de video y la barra de navegación inferior)

### 2. Abrir e instalar la app

Abre el enlace de la app en el navegador del móvil y funcionará directamente. Para usarla como app independiente:

- **Android:** en el menú del navegador elige «Instalar app» o «Añadir a la pantalla de inicio».
- **iPhone:** en Safari pulsa el botón de compartir y luego «Añadir a pantalla de inicio».

(Captura de pantalla: el menú del navegador en Android con la opción de instalar)

(Captura de pantalla: el botón de compartir de Safari y la opción «Añadir a pantalla de inicio»)

(Captura de pantalla: el icono de U-elegir en la pantalla de inicio del móvil)

### 3. Obtener la clave de API

La clave es necesaria para la búsqueda y las sugerencias, y es gratuita dentro de una cuota diaria. Pegar el enlace de un video funciona sin ella.

1. Abre Google Cloud Console y crea un proyecto.
2. Activa YouTube Data API v3.
3. Crea una API key y restríngela al enlace de la app y a este servicio.
4. Pega la clave en Ajustes dentro de la app y pulsa «Guardar».

La clave se guarda solo en tu navegador y no entra en el archivo de exportación. No la compartas con nadie.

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


«Exportar ajustes» guarda un archivo JSON con los filtros, las listas, los colores, las notas y la imagen de fondo; no incluye la clave de API ni el historial. «Importar ajustes» los restaura en cualquier dispositivo.

(Captura de pantalla: los botones de exportar e importar)



Si quieres guardarlo en tu móvil como un archivo de app en lugar de instalarlo desde el navegador:

1. Abre pwabuilder.com, pega el enlace de la app y pulsa «Start».
2. Pulsa «Package for stores» y luego «Generate Package» en la sección de Android.
3. Elige la opción de firma «New» para que genere una clave de firma dentro del archivo descargado, y pulsa «Download Package». Guarda la clave de firma y su contraseña en un lugar seguro: las necesitarás para cualquier actualización futura del APK.
4. Descomprime el archivo descargado y copia el archivo `.apk` a tu móvil.
5. Permite al navegador o al gestor de archivos «Instalar apps de fuentes desconocidas», abre el archivo y pulsa «Instalar».

La app resultante abre la propia web, así que las actualizaciones de la interfaz llegan sin reinstalar. Puede aparecer la barra de direcciones del navegador en la parte superior, porque vincular la app con la web (Digital Asset Links) es un paso opcional; no afecta a su funcionamiento.

(Captura de pantalla: la página principal de PWABuilder tras pegar el enlace)

(Captura de pantalla: la página «Package for stores» y el botón «Generate Package» en la sección de Android)

(Captura de pantalla: las opciones del paquete con la firma «New» elegida)

(Captura de pantalla: el contenido del archivo descargado con el archivo apk)

(Captura de pantalla: el aviso para permitir instalar apps de fuentes desconocidas)

(Captura de pantalla: la app tras instalar el APK en el móvil)

### 13. Notas

- Cada búsqueda consume unas 101 unidades de tu cuota diaria, es decir, unas 99 búsquedas. Las sugerencias desde canales son baratas, y las palabras clave consumen como una búsqueda.
- Los anuncios de YouTube pueden aparecer dentro del reproductor y la app no los bloquea.
- El límite diario cuenta solo el tiempo de reproducción dentro de la app.
