import { useEffect } from 'react';
import milk from './photos/milk.jpg';
import nebulizer from './photos/nebulizer.jpg';
import scale from './photos/scale.jpg';
import exam from './photos/exam.jpg';
import steth from './photos/steth.jpg';

const TEL1 = 'tel:+201112566393';
const TEL2 = 'tel:+20222913253';
const MAIL = 'mailto:kiddie.pediatrics@gmail.com';

const services = [
  {
    t: 'تطعيمات الأطفال',
    d: 'مركز متكامل لتطعيمات الأطفال ضد جميع الأمراض المعدية.',
    k: 'a',
  },
  {
    t: 'متابعة نمو الأطفال',
    d: 'متابعة نمو الطفل وإعداد نظام التغذية المناسب، وعلاج نقص النمو ولين العظام.',
    k: 'b',
  },
  {
    t: 'علاج الحساسية عند الأطفال',
    d: 'تشخيص وعلاج الحساسية بأنواعها: حساسية الصدر والأنف والجلد.',
    k: 'c',
  },
  {
    t: 'كلى الأطفال',
    d: 'تشخيص وعلاج أمراض الكلى مثل المتلازمة النفروزية والتشوهات الخلقية للكلى والمسالك البولية.',
    k: 'a',
  },
  {
    t: 'السمنة عند الأطفال',
    d: 'متابعة وتشخيص وعلاج حالات السمنة، ووضع برامج غذائية مناسبة لكل طفل.',
    k: 'b',
  },
  {
    t: 'الاضطرابات النفسية والسلوكية',
    d: 'تشخيص ووضع خطة علاج للاضطرابات النفسية والسلوكية للأطفال وصعوبات التعلم.',
    k: 'c',
  },
];

const cv = [
  'بكالوريوس الطب والجراحة — كلية الطب، جامعة عين شمس، بتقدير امتياز مع مرتبة الشرف.',
  'ماجستير طب الأطفال وحديثي الولادة — كلية الطب، جامعة عين شمس.',
  'دكتوراه طب الأطفال — جامعة عين شمس.',
  'مدرس طب الأطفال وحديثي الولادة بكلية الطب، جامعة عين شمس.',
  'استشاري طب الأطفال وحديثي الولادة بمستشفى كليوباترا.',
  'مدير وحدة الرعاية المركزة لحديثي الولادة والمبتسرين بمستشفى التقوى التخصصي، مصر الجديدة.',
  'استشاري ومدير وحدة الرعاية المركزة لحديثي الولادة والمبتسرين بمستشفى البدر التخصصي، مصر الجديدة.',
  'استشاري أمراض كلى الأطفال بمستشفى المطرية التعليمي.',
  'عضو الجمعية المصرية لحساسية ومناعة الأطفال.',
  'عضو الجمعية المصرية لأمراض زراعة الكلى لدى الأطفال.',
];

const rings = [
  { c: '#ef7d63', w: 62, y: -46 },
  { c: '#f0b429', w: 74, y: -14 },
  { c: '#2fa39b', w: 86, y: 18 },
  { c: '#0f5f63', w: 96, y: 50 },
  { c: '#e9c46a', w: 106, y: 82 },
];

export function App() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.rv'));
    if (!els.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    els.forEach((el) => el.classList.add('rv--armed'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="kd-page">
      <header className="kbar">
        <div className="kbar__in">
          <a className="kbrand" href="#top">
            <span className="kbrand__mark" aria-hidden="true">
              <span />
            </span>
            <span className="kbrand__txt">
              <b>Kiddie Clinic</b>
              <i>د. محمد عبد المنعم — طب الأطفال</i>
            </span>
          </a>
          <div className="kbar__act">
            <a className="kbar__tel" href={TEL1} dir="ltr">
              0111 256 6393
            </a>
            <a className="kbtn kbtn--coral" href={TEL1}>
              احجز بالتليفون
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="khero">
          <div className="khero__dots" aria-hidden="true" />
          <div className="kwrap khero__in">
            <div className="khero__copy">
              <p className="kicker">
                <span>طب الأطفال وحديثي الولادة</span>
                <i aria-hidden="true" />
                <span>مصر الجديدة</span>
              </p>
              <h1>د. محمد عبد المنعم</h1>
              <p className="khero__role">
                استشاري طب الأطفال وحديثي الولادة، ومدرس طب الأطفال بكلية الطب — جامعة عين شمس.
              </p>
              <p className="khero__lede">
                عيادة متكاملة للطفل من أول يوم: تطعيمات، متابعة نمو وتغذية، حساسية، كلى أطفال،
                وسمنة — في روكسي، مصر الجديدة.
              </p>
              <div className="khero__cta">
                <a className="kbtn kbtn--coral" href={TEL1}>
                  اتصل بالعيادة
                </a>
                <a className="kbtn kbtn--ghost" href={MAIL}>
                  راسلنا بالبريد
                </a>
              </div>
              <ul className="kchips">
                <li>تطعيمات</li>
                <li>متابعة نمو</li>
                <li>حساسية</li>
                <li>كلى أطفال</li>
              </ul>
            </div>

            <div className="tower" aria-hidden="true">
              <div className="tower__stage">
                {rings.map((r, i) => (
                  <span
                    className="tower__ring"
                    key={i}
                    style={{
                      ['--c' as string]: r.c,
                      ['--w' as string]: `${r.w}%`,
                      ['--y' as string]: `${r.y}px`,
                    }}
                  />
                ))}
                <span className="tower__top" />
              </div>
              <span className="tower__base" />
            </div>
          </div>
        </section>

        <section className="kgrowth">
          <div className="kwrap">
            <div className="khead rv">
              <p className="kicker kicker--dark">
                <span>GROWTH</span>
                <i aria-hidden="true" />
                <span>متابعة النمو</span>
              </p>
              <h2>الطفل مش رقم على مخطط</h2>
              <p className="khead__sub">
                متابعة النمو عندنا معناها قياس، ونظام تغذية مناسب للطفل، وخطة واضحة لو فيه نقص نمو
                أو لين عظام — مش مجرد وزن وطول على ورقة.
              </p>
            </div>

            <figure className="chart rv">
              <svg viewBox="0 0 900 260" role="img" aria-label="مخطط نمو توضيحي">
                <defs>
                  <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2fa39b" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#2fa39b" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M40 210 C 150 190, 210 150, 300 132 S 470 104, 560 78 S 760 46, 860 30" fill="none" stroke="#2fa39b" strokeWidth="3" />
                <path d="M40 210 C 150 190, 210 150, 300 132 S 470 104, 560 78 S 760 46, 860 30 L 860 250 L 40 250 Z" fill="url(#fill)" stroke="none" />
                <path d="M40 232 C 170 220, 250 196, 340 182 S 520 160, 620 140 S 780 116, 860 104" fill="none" stroke="#ef7d63" strokeWidth="2" strokeDasharray="6 7" />
                {[
                  [120, 196],
                  [260, 145],
                  [400, 118],
                  [540, 84],
                  [680, 56],
                  [820, 34],
                ].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="6" fill="#fbf6ee" stroke="#0f5f63" strokeWidth="3" />
                ))}
              </svg>
              <figcaption>
                مخطط توضيحي لأنماط النمو — ليس قياسًا لطفل بعينه.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="kserv" id="services">
          <div className="kwrap">
            <div className="khead rv">
              <p className="kicker kicker--dark">
                <span>SERVICES</span>
                <i aria-hidden="true" />
                <span>الخدمات</span>
              </p>
              <h2>إيه اللي بتقدمه العيادة</h2>
            </div>
            <div className="kcards">
              {services.map((s, i) => (
                <article className={`kcard kcard--${s.k} rv`} key={s.t}>
                  <span className="kcard__dot" aria-hidden="true" />
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="kcred">
          <div className="kwrap kcred__in">
            <div className="kcred__side rv">
              <p className="kicker">
                <span>CREDENTIALS</span>
                <i aria-hidden="true" />
                <span>السيرة</span>
              </p>
              <h2>مؤهلاته ومواقعه</h2>
              <p className="kcred__note">
                كل ما هو مكتوب هنا منقول من صفحة «د. محمد عبد المنعم» على موقعه الرسمي.
              </p>
              <figure className="kcred__photo">
                <img src={steth} alt="فحص طفل بسماعة — صورة توضيحية من موقع العيادة" />
                <figcaption>صورة توضيحية من موقع العيادة</figcaption>
              </figure>
            </div>
            <ol className="klist">
              {cv.map((c) => (
                <li className="rv" key={c}>
                  {c}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="kquote">
          <div className="kwrap">
            <blockquote className="rv">
              أطفالنا يستحقون أعلى مستويات الرعاية الصحية والنفسية والتربوية. والآباء والأمهات
              يستحقون أعلى مستويات التوعية والتوجيه ليكونوا قادرين على توفير هذه الرعاية.
              <cite>رؤيتنا — من الموقع الرسمي للعيادة</cite>
            </blockquote>
          </div>
        </section>

        <section className="kstrip">
          <div className="kwrap kstrip__in">
            <figure className="kphoto rv">
              <img src={scale} alt="ميزان وزن الأطفال — صورة توضيحية من موقع العيادة" />
            </figure>
            <figure className="kphoto rv">
              <img src={nebulizer} alt="جلسة بخار لطفلة — صورة توضيحية من موقع العيادة" />
            </figure>
            <figure className="kphoto rv">
              <img src={milk} alt="طفل يشرب اللبن — صورة توضيحية من موقع العيادة" />
            </figure>
            <figure className="kphoto rv">
              <img src={exam} alt="فحص طفل — صورة توضيحية من موقع العيادة" />
            </figure>
          </div>
        </section>

        <section className="kcontact" id="contact">
          <div className="kwrap kcontact__in">
            <div className="kcontact__txt rv">
              <p className="kicker kicker--dark">
                <span>VISIT</span>
                <i aria-hidden="true" />
                <span>روكسى</span>
              </p>
              <h2>مكان العيادة والتواصل</h2>
              <dl className="kdl">
                <div>
                  <dt>العنوان</dt>
                  <dd>
                    19أ شارع الخليفة المأمون، أمام سوق العصر، أعلى صيدلية الميري، الدور الثاني،
                    مصر الجديدة.
                  </dd>
                </div>
                <div>
                  <dt>الهواتف</dt>
                  <dd>
                    <a href={TEL1} dir="ltr">
                      0111 256 6393
                    </a>
                    <span className="kdl__sep">·</span>
                    <a href={TEL2} dir="ltr">
                      022 291 3253
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>البريد</dt>
                  <dd>
                    <a href={MAIL} dir="ltr">
                      kiddie.pediatrics@gmail.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>مقالات</dt>
                  <dd>
                    <a href="https://kiddie-pediatrics.blogspot.com/" target="_blank" rel="noreferrer">
                      مدونة العيادة على Blogger
                    </a>
                  </dd>
                </div>
              </dl>
              <p className="kcontact__note">
                مواعيد العمل مش منشورة على موقع العيادة — الحجز والاستفسار على أرقام التليفون.
              </p>
              <div className="kcontact__cta">
                <a className="kbtn kbtn--coral" href={TEL1}>
                  اتصل الآن
                </a>
                <a className="kbtn kbtn--ghost-dark" href={TEL2}>
                  الرقم الأرضي
                </a>
              </div>
            </div>

            <div className="kpin rv" aria-hidden="true">
              <span className="kpin__grid" />
              <span className="kpin__road kpin__road--h" />
              <span className="kpin__road kpin__road--v" />
              <span className="kpin__label">شارع الخليفة المأمون</span>
              <span className="kpin__dot" />
              <span className="kpin__tag">العيادة — الدور الثاني</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="kfoot">
        <p>عرض تصميم غير رسمي — الصور من الموقع الرسمي للعيادة.</p>
      </footer>
    </div>
  );
}
