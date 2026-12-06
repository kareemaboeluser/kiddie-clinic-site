import satin from './assets/satin.jpg';

const TREAT = [
  { n: '01', t: 'التطعيمات والأمصال', b: 'متابعة جدول التطعيمات الأساسية والتطعيمات الإضافية في العيادة.' },
  { n: '02', t: 'أمراض الكلى', b: 'العيوب والتشوهات الخلقية للكلى، التبول اللاإرادي، المتلازمة النفروزية.' },
  { n: '03', t: 'الحساسية بأنواعها', b: 'حساسية الأنف، حساسية الصدر، وحساسية الألبان واضطرابات الجهاز الهضمي.' },
  { n: '04', t: 'النمو والتغذية', b: 'سوء التغذية، لين العظام، التغذية السليمة، والسمنة في الأطفال.' },
];

const CRED = [
  'بكالوريوس الطب والجراحة، كلية الطب، جامعة عين شمس، بتقدير امتياز مع مرتبة الشرف',
  'ماجستير طب الأطفال وحديثي الولادة، جامعة عين شمس',
  'دكتوراة طب الأطفال، جامعة عين شمس',
  'مدرس طب الأطفال وحديثي الولادة بكلية الطب، جامعة عين شمس',
  'استشاري طب الأطفال وحديثي الولادة بمستشفى كليوباترا',
  'مدير وحدة الرعاية المركزة لحديثي الولادة والمبتسرين، مستشفى التقوى التخصصي',
  'استشاري ومدير وحدة الرعاية المركزة لحديثي الولادة والمبتسرين، مستشفى البدر التخصصي',
  'استشاري أمراض كلى الأطفال بمستشفى المطرية التعليمي',
  'عضو الجمعية المصرية لحساسية ومناعة الأطفال',
  'عضو الجمعية المصرية لأمراض زراعة الكلى لدى الأطفال',
];

export function App() {
  return (
    <div className="p" dir="rtl">
      <a className="p-skip" href="#treat">تخطَّ إلى الخدمات</a>

      <header className="p-top">
        <div className="p-top-in">
          <span className="p-logo">Kiddie<span>Clinic</span></span>
          <nav className="p-nav">
            <a href="#treat">الخدمات</a>
            <a href="#doctor">الدكتور</a>
            <a href="#visit">العيادة</a>
          </nav>
          <a className="p-tel" href="tel:02222913253" dir="ltr">02 2291 3253</a>
        </div>
      </header>

      <section className="p-hero">
        <div className="p-hero-in">
          <div>
            <p className="p-kick">عيادة أطفال وحديثي ولادة · روكسي، مصر الجديدة</p>
            <h1><span>د. محمد</span><span>عبد المنعم</span></h1>
            <p className="p-hero-sub">
              استشاري طب الأطفال وحديثي الولادة، ومدرس بكلية الطب جامعة عين شمس.
              متابعة النمو والتغذية والتطعيمات والحساسية وأمراض كلى الأطفال.
            </p>
            <div className="p-cta">
              <a className="p-btn p-btn-solid" href="tel:01223831182">احجز · 0122 383 1182</a>
              <a className="p-btn p-btn-line" href="#visit">العنوان</a>
            </div>
          </div>
          <div className="p-sticker">
            <span className="p-sticker-k">عيادة</span>
            <span className="p-sticker-w">Kiddie</span>
            <span className="p-sticker-l">رعاية متكاملة للأطفال</span>
          </div>
        </div>
      </section>

      <figure className="p-band">
        <img src={satin} alt="نسيج ساتان فاتح" />
        <figcaption>
          <span className="p-band-l">رعاية من أول يوم</span>
          <span className="p-band-r">صورة: نسيج ساتان، ملكية عامة (CC0)، ويكيميديا كومنز</span>
        </figcaption>
      </figure>

      <section className="p-treat" id="treat">
        <div className="p-sec-head">
          <h2>ما نعالجه</h2>
          <p>أربعة محاور، من التطعيمات إلى أمراض الكلى والحساسية.</p>
        </div>
        <ol className="p-grid">
          {TREAT.map((x) => (
            <li key={x.n}>
              <span className="p-n">{x.n}</span>
              <h3>{x.t}</h3>
              <p>{x.b}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="p-doctor" id="doctor">
        <div className="p-doctor-in">
          <h2>د. محمد عبد المنعم شرف</h2>
          <ul className="p-cred">
            {CRED.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </section>

      <section className="p-visit" id="visit">
        <div className="p-visit-in">
          <div className="p-card">
            <span className="p-card-k">العيادة</span>
            <p className="p-addr">
              ١٩ شارع الخليفة المأمون، أمام سوق العصر، أعلى صيدلية الميري،
              الدور الثاني، روكسي، مصر الجديدة.
            </p>
            <div className="p-nums">
              <a href="tel:02222913253" dir="ltr">02 2291 3253</a>
              <a href="tel:01223831182" dir="ltr">0122 383 1182</a>
            </div>
            <a className="p-mail" href="mailto:kiddie.pediatrics@gmail.com" dir="ltr">kiddie.pediatrics@gmail.com</a>
          </div>
          <div className="p-hours">
            <span className="p-card-k">المواعيد</span>
            <p>المواعيد غير منشورة على الموقعين. الاتصال على الأرقام أعلاه للحجز.</p>
          </div>
        </div>
      </section>

      <footer className="p-foot">
        <p>تصميم عرض غير رسمي. البيانات من موقع العيادة kiddie-pediatrics.com ومدونتها.</p>
      </footer>
    </div>
  );
}
