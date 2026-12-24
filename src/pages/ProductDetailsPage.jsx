import { useParams, useNavigate } from 'react-router-dom';

export function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <section>
      <button type="button" onClick={() => navigate(-1)}>
        ← Назад
      </button>
      <h1>Карточка товара #{id}</h1>
    </section>
  );
}
