import { Link } from 'react-router-dom';
import '../styles/home.css';

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-hero">
        <h1 className="home-title">ФундаментПро</h1>
        <h2 className="home-subtitle">Профессиональный расчет свайных фундаментов</h2>
        <p className="home-description">
          Наш сервис предоставляет точные расчеты свайных фундаментов для различных типов грунта. Мы используем
          современные методы инженерных расчетов и учитываем все особенности грунтовых условий для обеспечения
          надежности и долговечности вашего фундамента.
        </p>
        <div className="home-cta">
          <Link to="/soils" className="home-cta-button">
            Посмотреть типы грунтов
          </Link>
        </div>
      </div>

      <div className="home-features">
        <div className="home-feature">
          <img
            src="/images/feature1.jpg"
            alt="Точные расчеты"
            className="home-feature-image"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <h3 className="home-feature-title">Точные расчеты</h3>
          <p className="home-feature-text">
            Используем проверенные методики расчета несущей способности свайных фундаментов с учетом характеристик
            различных типов грунта.
          </p>
        </div>

        <div className="home-feature">
          <img
            src="/images/feature2.jpg"
            alt="Различные типы грунта"
            className="home-feature-image"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <h3 className="home-feature-title">Различные типы грунта</h3>
          <p className="home-feature-text">
            Поддержка расчетов для песка, глины, суглинка и других типов грунта с различными показателями плотности и
            сопротивления.
          </p>
        </div>

        <div className="home-feature">
          <img
            src="/images/feature3.jpg"
            alt="Профессиональный подход"
            className="home-feature-image"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <h3 className="home-feature-title">Профессиональный подход</h3>
          <p className="home-feature-text">
            Все расчеты выполняются с учетом действующих строительных норм и правил, обеспечивая безопасность и
            надежность конструкций.
          </p>
        </div>
      </div>
    </div>
  );
}

