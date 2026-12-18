-- Las fichas de catálogo sin imagen usan una portada tipográfica en la web.
-- El carrusel sigue exigiendo una imagen.
alter table public.catalog_titles
  drop constraint catalog_titles_check,
  add constraint featured_titles_have_an_image
    check (not is_featured or backdrop_path is not null or poster_path is not null);

insert into public.catalog_titles (id, title, kind, genre, teaser, synopsis)
select seed.id::uuid, seed.title, seed.kind, seed.genre, seed.teaser, seed.synopsis
from (values
  ('1ab4c954-76b8-41ba-af0a-f0038dd61201', 'La boda de mi mejor amiga', 'Película', 'Comedia',
   'Una pastelera se convierte en dama de honor de su mejor amiga.',
   'Annie acepta organizar la despedida de soltera de Lillian cuando su propia vida atraviesa un mal momento. Su rivalidad con otra dama de honor complica los preparativos y pone a prueba la amistad de las dos.'),
  ('1ab4c954-76b8-41ba-af0a-f0038dd61202', 'Brooklyn Nine-Nine', 'Serie', 'Comedia',
   'Un capitán estricto toma el mando de una comisaría de Brooklyn.',
   'Jake Peralta resuelve casos con talento, aunque no suele respetar las normas. Cuando el capitán Holt llega a la comisaría, todo el equipo debe acostumbrarse a una nueva forma de trabajar.'),
  ('1ab4c954-76b8-41ba-af0a-f0038dd61203', 'Zodiac', 'Película', 'Thriller, Crimen',
   'Las cartas de un asesino llevan a periodistas y policías tras su pista.',
   'Después de que un asesino envíe mensajes cifrados a la prensa de San Francisco, un dibujante de periódico se obsesiona con descubrir su identidad mientras la investigación se prolonga durante años.'),
  ('1ab4c954-76b8-41ba-af0a-f0038dd61204', 'Mindhunter', 'Serie', 'Suspense, Crimen',
   'Dos agentes del FBI buscan entender cómo piensan los asesinos en serie.',
   'A finales de los setenta, dos agentes y una psicóloga entrevistan a presos condenados por asesinatos para identificar patrones que les permitan investigar casos abiertos.'),
  ('1ab4c954-76b8-41ba-af0a-f0038dd61205', 'La llegada', 'Película', 'Ciencia ficción, Drama',
   'Una lingüista busca comunicarse con visitantes de otro mundo.',
   'Cuando varias naves aparecen en distintos puntos del planeta, el ejército recurre a Louise Banks para interpretar el idioma de sus ocupantes antes de que aumente la tensión internacional.'),
  ('1ab4c954-76b8-41ba-af0a-f0038dd61206', 'Severance', 'Serie', 'Ciencia ficción, Thriller',
   'Los empleados de Lumon no recuerdan lo que les ocurre fuera de la oficina.',
   'Mark trabaja en una empresa que separa mediante un procedimiento los recuerdos laborales de los personales. Una visita inesperada fuera del trabajo lo lleva a cuestionar qué hace realmente en Lumon.'),
  ('1ab4c954-76b8-41ba-af0a-f0038dd61207', 'Whiplash', 'Película', 'Drama, Música',
   'Un joven batería aspira a sobresalir en un conservatorio de jazz.',
   'Andrew Neyman entra en la banda del profesor Terence Fletcher. A medida que los ensayos se vuelven más duros, tendrá que decidir cuánto está dispuesto a sacrificar para ser un gran músico.'),
  ('1ab4c954-76b8-41ba-af0a-f0038dd61208', 'The Bear', 'Serie', 'Drama, Comedia',
   'Un chef vuelve a Chicago para hacerse cargo del negocio familiar.',
   'Carmy deja la alta cocina para dirigir una tienda de bocadillos marcada por las deudas y el duelo. Junto a su equipo intenta salvar el negocio y encontrar una manera de trabajar sin hacerse daño.'),
  ('1ab4c954-76b8-41ba-af0a-f0038dd61209', 'Spider-Man: Un nuevo universo', 'Película', 'Animación, Aventura',
   'Miles Morales conoce a otros Spider-Man llegados de realidades paralelas.',
   'Tras adquirir poderes arácnidos, Miles debe aprender a usarlos junto a héroes de otros universos. Para enviarles de vuelta tendrá que detener el colisionador que los trajo a Brooklyn.'),
  ('1ab4c954-76b8-41ba-af0a-f0038dd61210', 'Avatar: La leyenda de Aang', 'Serie', 'Animación, Fantasía',
   'Un joven maestro del aire debe aprender a controlar los cuatro elementos.',
   'Después de despertar tras un siglo congelado, Aang viaja con Katara y Sokka para completar su entrenamiento y poner fin a la guerra iniciada por la Nación del Fuego.'),
  ('1ab4c954-76b8-41ba-af0a-f0038dd61211', 'Déjame salir', 'Película', 'Terror, Thriller',
   'Una visita familiar se vuelve inquietante para un joven fotógrafo.',
   'Chris acompaña a su novia a conocer a sus padres. La actitud de los anfitriones y varios sucesos extraños le convencen de que necesita marcharse antes de descubrir qué oculta la familia.'),
  ('1ab4c954-76b8-41ba-af0a-f0038dd61212', 'La maldición de Hill House', 'Serie', 'Terror, Drama',
   'Cinco hermanos se reencuentran y revisan lo que sucedió en su casa de infancia.',
   'Una tragedia reúne a los hermanos Crain, que recuerdan el verano que pasaron en Hill House. Sus versiones sacan a la luz cómo les afectaron la mansión y una pérdida familiar que nunca han superado.')
) as seed(id, title, kind, genre, teaser, synopsis)
where not exists (
  select 1 from public.catalog_titles as existing
  where lower(btrim(existing.title)) = lower(seed.title) and existing.kind = seed.kind
)
on conflict (id) do nothing;
