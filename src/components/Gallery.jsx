import { IMG, bg } from '../config';
export default function Gallery() {
  return (
    <section className="sec">
      <div className="head reveal"><h2>Galeria de <em>trabalhos</em></h2><p>Registros dos serviços realizados pela Avelar Clean.</p></div>
      <div className="gal reveal">
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const src = IMG.gallery[i];
          return <div key={i} className={`g g${i}`} style={src ? bg(src) : undefined}>{!src && <span>Foto do trabalho</span>}</div>;
        })}
      </div>
    </section>
  );
}
