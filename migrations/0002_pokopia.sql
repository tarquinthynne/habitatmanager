-- Pokopia habitat manager. Pokémon catalogue is shared.
-- Habitats and assignments are private to the signed-in user.
-- A Pokémon's location and its habitat's location are independent.

create table if not exists locations (
  id text primary key,
  name text not null unique,
  is_predefined boolean not null default true,
  sort_order integer not null
);

create table if not exists pokemon (
  id text primary key,
  name text not null,
  pokedex_number integer,
  source_category text not null,
  image_url text,
  sort_index integer not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint pokemon_source_chk check (source_category in ('Base Game', 'Bubbly Basin'))
);

create table if not exists habitats (
  id text primary key,
  user_id text not null,
  name text not null,
  description text not null default '',
  location_id text references locations (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists habitats_user_id_idx on habitats (user_id);

create table if not exists assignments (
  user_id text not null,
  pokemon_id text not null references pokemon (id),
  habitat_id text references habitats (id) on delete set null,
  location_id text references locations (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, pokemon_id)
);

create index if not exists assignments_user_idx on assignments (user_id);
create index if not exists assignments_habitat_idx on assignments (habitat_id);
create index if not exists assignments_location_idx on assignments (location_id);

create table if not exists app_meta (
  key text primary key,
  value text not null
);

-- Replaces one user's habitats and assignments in a single transaction.
create or replace function replace_user_pokopia(
  p_user_id text,
  p_habitats jsonb,
  p_assignments jsonb
) returns void
language plpgsql
as $$
begin
  delete from assignments where user_id = p_user_id;
  delete from habitats where user_id = p_user_id;
  insert into habitats (id, user_id, name, description, location_id, created_at, updated_at)
  select id, p_user_id, name, description, location_id, created_at, updated_at
  from jsonb_to_recordset(p_habitats) as h(
    id text,
    name text,
    description text,
    location_id text,
    created_at timestamptz,
    updated_at timestamptz
  );
  insert into assignments (user_id, pokemon_id, habitat_id, location_id)
  select p_user_id, pokemon_id, habitat_id, location_id
  from jsonb_to_recordset(p_assignments) as a(
    pokemon_id text,
    habitat_id text,
    location_id text
  );
end;
$$;

