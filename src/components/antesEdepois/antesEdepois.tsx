import "./antesEdepois.css"
import IMAGENS from "../../imagens/Imagens";
function AntesEdepois(){
return(
    <section className="quadro" style={{ backgroundImage:`url(${IMAGENS.cademia})`, backgroundSize: `50%`, height: `33vh`}}>
        <div className="primeiro">
        <><p className="browser-warning">
        If this looks wonky to you it's because this browser doesn't support the CSS
        property 'aspect-ratio'.
    </p><div className="stack">
            <div className="card">
                <div className="image"style={{ backgroundImage:`url(${IMAGENS.antes1})`, backgroundSize: `100%`}}></div>
            </div>
        </div></>
        </div>
        <div className="primeiro">
        <><p className="browser-warning">
        If this looks wonky to you it's because this browser doesn't support the CSS
        property 'aspect-ratio'.
    </p><div className="stack">
            <div className="card">
                <div className="image"></div>
            </div>
        </div></>
        </div>
        <div className="primeiro">
        <><p className="browser-warning">
        If this looks wonky to you it's because this browser doesn't support the CSS
        property 'aspect-ratio'.
    </p><div className="stack">
            <div className="card">
                <div className="image"></div>
            </div>
        </div></>
        </div>
        
    </section>
)
    
}
export default AntesEdepois;