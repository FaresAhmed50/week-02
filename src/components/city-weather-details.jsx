import {Icon} from "./icon.jsx";

export const CityWeatherDetails = ({details, today}) => {
    return (
        <section className="weather-details" aria-labelledby="details-heading">

            <div className="section-heading">
                <h2 id="details-heading">The little details</h2>
                <span>Right now</span>
            </div>

            <dl className="details-grid">
                {details.map(detail =>
                    <div className="detail-item" key={detail.label}>
                        <dt><Icon name={detail.icon}/>{detail.label}</dt>
                        <dd className="detail-value">{detail.value}</dd>
                        <dd className="detail-note">{detail.note}</dd>
                    </div>
                )}
            </dl>

            <div className="sun-times">
                <div><Icon name="sunrise" /><span>Sunrise<strong>{today?.astro?.sunrise || '—'}</strong></span></div>
                <div className="sun-path" aria-hidden="true" />
                <div><Icon name="sunset" /><span>Sunset<strong>{today?.astro?.sunset || '—'}</strong></span></div>
            </div>

        </section>
    )
}
