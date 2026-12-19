

### 1. ما هو U-elegir؟

موقع للجوال يعمل كتطبيق، لمشاهدة يوتيوب بدون ما يجيب لك الصداع وسدت النفس: بحث أو لصق رابط، ومشغّل بلا تعليقات ولا اقتراحات جانبية، وفلاتر تتحكم فيها أنت. هو أداة لتنظيم الواجهة، وليس أداة لكسر قيود يوتيوب أو حجب الإعلانات.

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


### 4. البحث ولصق الرابط

اكتب كلمة البحث، واختر النوع بجانب الحقل: فيديو أو قناة أو قائمة تشغيل. عند اختيار قناة أو قائمة تظهر مقاطعها. وإذا لصقت رابط فيديو يفتح المشغّل مباشرة دون المرور بالنتائج.


### 5. شاشة المشاهدة

يعرض المشغّل الفيديو فقط. تحته أزرار حجب القناة، وإضافتها للقائمة المسموح بها أو لمصادر الاقتراحات، ومؤقت للجلسة، ومساحة لملاحظاتك بدل التعليقات. بعد انتهاء المقطع يظهر زر «أعد التشغيل» ولا تظهر مقاطع مقترحة من يوتيوب.


### 6. الفلاتر

- **حجب قناة:** من زر «احجب القناة» تحت المقطع. تختفي القناة من النتائج والاقتراحات، وتُلغى من الإعدادات.
- **القائمة المسموح بها:** أضف قنوات، ثم فعّل «اعرض القنوات المسموح بها فقط». لا تؤثر إذا كانت القائمة فارغة.
- **حجب الموسيقى:** يعتمد على تصنيف يوتيوب وكلمات العنوان، فهو تقريبي.
- **أقل مدة للمقطع:** تستبعد المقاطع القصيرة ومنها الشورتس.


### 7. الاقتراحات

الاقتراحات تأتي من مصادرك أنت لا من خوارزمية يوتيوب: قنوات تختارها، وكلمات مفتاحية. أضف قناة من الزر تحت المقطع أو من معرّفها (يبدأ بـ UC) في الإعدادات. تظهر الاقتراحات في الرئيسية وتحت المقطع، ويمكن إيقاف كل واحد منهما، وتتحدث كل 6 ساعات.


### 8. السجل والنية والحد اليومي

يحفظ السجل ما شاهدته على جهازك فقط، ويمكنك إيقافه أو مسحه. خيار «اسألني عن نيتي» يعرض سؤالًا قبل كل مقطع. والحد اليومي يوقف المشاهدة عند بلوغ المدة التي تختارها.



زر «تصدير الإعدادات» يحفظ ملف JSON فيه الفلاتر والقوائم والألوان والملاحظات وصورة الخلفية، ولا يشمل مفتاح API ولا السجل. «استيراد الإعدادات» يعيدها على أي جهاز.



إذا أردت حفظه على جوالك كملف تطبيق بدل التثبيت من المتصفح:

1. افتح pwabuilder.com والصق رابط التطبيق ثم اضغط «Start».
2. اضغط «Package for stores»، ثم «Generate Package» في قسم Android.
3. اختر خيار التوقيع «New» لينشئ لك مفتاح توقيع داخل الملف المحمّل، ثم اضغط «Download Package». احتفظ بمفتاح التوقيع وكلمة مروره في مكان آمن، فستحتاجهما لأي تحديث لاحق للـ APK.
4. فك ضغط الملف المحمّل وانسخ ملف `.apk` إلى جوالك.
5. اسمح للمتصفح أو لمدير الملفات بـ «تثبيت تطبيقات من مصادر غير معروفة»، ثم افتح الملف واضغط «تثبيت».

التطبيق الناتج يفتح الموقع نفسه، فتصله تحديثات الواجهة دون إعادة تثبيت. وقد يظهر شريط عنوان المتصفح في أعلاه، لأن ربط التطبيق بالموقع (Digital Asset Links) خطوة اختيارية، ولا يؤثر ذلك على عمله.



### 13. ملاحظات

- كل بحث يستهلك نحو 101 وحدة من حصتك اليومية، أي قرابة 99 بحثًا. الاقتراحات من القنوات رخيصة، وكلمات الاقتراحات تستهلك مثل البحث.
- إعلانات يوتيوب قد تظهر داخل المشغّل ولا يحجبها التطبيق.
- الحد اليومي يحسب وقت التشغيل الفعلي داخل التطبيق فقط.

---



### 1. ¿Qué es U-elegir?

Una web para el móvil que funciona como una app, para ver YouTube sin que te dé el dolor de cabeza ni el hartazgo de cada día: búsqueda o enlace pegado, un reproductor sin comentarios ni sugerencias laterales, y filtros que controlas tú. Es una herramienta para ordenar la interfaz, no para saltarse las restricciones de YouTube ni bloquear sus anuncios.

### 2. Abrir e instalar la app

Abre el enlace de la app en el navegador del móvil y funcionará directamente. Para usarla como app independiente:

- **Android:** en el menú del navegador elige «Instalar app» o «Añadir a la pantalla de inicio».
- **iPhone:** en Safari pulsa el botón de compartir y luego «Añadir a pantalla de inicio».



### 3. Obtener la clave de API

La clave es necesaria para la búsqueda y las sugerencias, y es gratuita dentro de una cuota diaria. Pegar el enlace de un video funciona sin ella.

1. Abre Google Cloud Console y crea un proyecto.
2. Activa YouTube Data API v3.
3. Crea una API key y restríngela al enlace de la app y a este servicio.
4. Pega la clave en Ajustes dentro de la app y pulsa «Guardar».

La clave se guarda solo en tu navegador y no entra en el archivo de exportación. No la compartas con nadie.



### 4. Búsqueda y enlaces

Escribe lo que buscas y elige el tipo junto al campo: video, canal o lista de reproducción. Al elegir canal o lista se muestran sus videos. Si pegas el enlace de un video, el reproductor se abre directamente sin pasar por los resultados.



### 5. Pantalla de reproducción

El reproductor muestra solo el video. Debajo hay botones para bloquear el canal, añadirlo a la lista permitida o a las fuentes de sugerencias, un temporizador de sesión y un espacio para tus notas en lugar de los comentarios. Al terminar el video aparece el botón «Reproducir de nuevo» y no se muestran videos sugeridos por YouTube.



### 6. Filtros

- **Bloquear un canal:** con el botón «Bloquear canal» bajo el video. El canal desaparece de los resultados y las sugerencias, y se desbloquea desde Ajustes.
- **Lista permitida:** añade canales y activa «Mostrar solo canales permitidos». No tiene efecto si la lista está vacía.
- **Bloquear música:** se basa en la categoría de YouTube y en palabras del título, así que es aproximado.
- **Duración mínima:** descarta los videos cortos, incluidos los Shorts.



### 7. Sugerencias

Las sugerencias salen de tus propias fuentes, no del algoritmo de YouTube: canales que eliges y palabras clave. Añade un canal desde el botón bajo el video o con su ID (empieza por UC) en Ajustes. Las sugerencias aparecen en el inicio y bajo el video, cada una se puede desactivar, y se actualizan cada 6 horas.



### 8. Historial, intención y límite diario

El historial guarda lo que viste solo en tu dispositivo, y puedes desactivarlo o borrarlo. La opción «Preguntarme mi intención» muestra una pregunta antes de cada video. El límite diario detiene la reproducción al alcanzar el tiempo que elijas.


«Exportar ajustes» guarda un archivo JSON con los filtros, las listas, los colores, las notas y la imagen de fondo; no incluye la clave de API ni el historial. «Importar ajustes» los restaura en cualquier dispositivo.

Si quieres guardarlo en tu móvil como un archivo de app en lugar de instalarlo desde el navegador:

1. Abre pwabuilder.com, pega el enlace de la app y pulsa «Start».
2. Pulsa «Package for stores» y luego «Generate Package» en la sección de Android.
3. Elige la opción de firma «New» para que genere una clave de firma dentro del archivo descargado, y pulsa «Download Package». Guarda la clave de firma y su contraseña en un lugar seguro: las necesitarás para cualquier actualización futura del APK.
4. Descomprime el archivo descargado y copia el archivo `.apk` a tu móvil.
5. Permite al navegador o al gestor de archivos «Instalar apps de fuentes desconocidas», abre el archivo y pulsa «Instalar».

La app resultante abre la propia web, así que las actualizaciones de la interfaz llegan sin reinstalar. Puede aparecer la barra de direcciones del navegador en la parte superior, porque vincular la app con la web (Digital Asset Links) es un paso opcional; no afecta a su funcionamiento.


### 13. Notas

- Cada búsqueda consume unas 101 unidades de tu cuota diaria, es decir, unas 99 búsquedas. Las sugerencias desde canales son baratas, y las palabras clave consumen como una búsqueda.
- Los anuncios de YouTube pueden aparecer dentro del reproductor y la app no los bloquea.
- El límite diario cuenta solo el tiempo de reproducción dentro de la app.
