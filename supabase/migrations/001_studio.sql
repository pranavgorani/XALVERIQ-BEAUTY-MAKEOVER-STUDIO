-- Supabase target schema. Provisioning and writes require a trusted server.
begin;
create extension if not exists btree_gist;
create table public.organizations(id uuid primary key default gen_random_uuid(),name text not null,domain text unique,plan text not null default 'starter' check(plan in ('starter','professional','premium','enterprise')),created_at timestamptz default now(),updated_at timestamptz default now());
create table public.organization_members(id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,user_id uuid not null references auth.users,role text not null check(role in ('customer','artist','admin')),unique(organization_id,user_id),created_at timestamptz default now(),updated_at timestamptz default now());
alter table public.organization_members enable row level security;
alter table public.organizations enable row level security;
create policy own_membership on public.organization_members for select to authenticated using(user_id=auth.uid());
create policy member_read on public.organizations for select to authenticated using(exists(select from public.organization_members m where m.organization_id=organizations.id and m.user_id=auth.uid()));
create function public.studio_touch() returns trigger language plpgsql set search_path='' as $$begin new.updated_at=now();return new;end$$;
create table public.profiles(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),display_name text);
create table public.artists(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),name text not null);
create table public.service_categories(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),name text not null);
create table public.services(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),name text not null,price_paise bigint not null check(price_paise>=0),duration_minutes int check(duration_minutes>0),service_categories_id uuid not null,foreign key (organization_id,service_categories_id) references public.service_categories(organization_id,id));
create table public.artist_services(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),artists_id uuid not null,foreign key (organization_id,artists_id) references public.artists(organization_id,id),services_id uuid not null,foreign key (organization_id,services_id) references public.services(organization_id,id),unique(organization_id,artists_id,services_id));
create table public.artist_availability(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),artists_id uuid not null,foreign key (organization_id,artists_id) references public.artists(organization_id,id),hours tstzrange);
create table public.availability_exceptions(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),artists_id uuid not null,foreign key (organization_id,artists_id) references public.artists(organization_id,id),day date);
create table public.packages(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),name text not null);
create table public.package_items(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),packages_id uuid not null,foreign key (organization_id,packages_id) references public.packages(organization_id,id),services_id uuid not null,foreign key (organization_id,services_id) references public.services(organization_id,id));
create table public.pricing_rules(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),kind text,amount bigint);
create table public.customers(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),name text);
create table public.leads(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),stage text default 'New',email text);
create table public.lead_notes(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),leads_id uuid not null,foreign key (organization_id,leads_id) references public.leads(organization_id,id),note text);
create table public.consultations(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),customers_id uuid not null,foreign key (organization_id,customers_id) references public.customers(organization_id,id),brief text);
create table public.quotations(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),customers_id uuid not null,foreign key (organization_id,customers_id) references public.customers(organization_id,id),total bigint check(total>=0),expires timestamptz);
create table public.quotation_items(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),quotations_id uuid not null,foreign key (organization_id,quotations_id) references public.quotations(organization_id,id),amount bigint);
create table public.bookings(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),customers_id uuid not null,foreign key (organization_id,customers_id) references public.customers(organization_id,id),artists_id uuid not null,foreign key (organization_id,artists_id) references public.artists(organization_id,id),quotations_id uuid not null,foreign key (organization_id,quotations_id) references public.quotations(organization_id,id),status text not null default 'Requested',period tstzrange not null check(not isempty(period)),exclude using gist (organization_id with =,artists_id with =,period with &&) where (status<>'Cancelled'));
create table public.booking_events(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),bookings_id uuid not null,foreign key (organization_id,bookings_id) references public.bookings(organization_id,id),status text);
create table public.booking_items(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),bookings_id uuid not null,foreign key (organization_id,bookings_id) references public.bookings(organization_id,id),services_id uuid not null,foreign key (organization_id,services_id) references public.services(organization_id,id));
create table public.slot_reservations(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),artists_id uuid not null,foreign key (organization_id,artists_id) references public.artists(organization_id,id),period tstzrange,expires timestamptz);
create table public.payments(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),bookings_id uuid not null,foreign key (organization_id,bookings_id) references public.bookings(organization_id,id),gateway_order text unique,amount bigint check(amount>0),currency text default 'INR');
create table public.payment_events(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),payments_id uuid not null,foreign key (organization_id,payments_id) references public.payments(organization_id,id),event_id text unique);
create table public.refunds(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),payments_id uuid not null,foreign key (organization_id,payments_id) references public.payments(organization_id,id),amount bigint check(amount>0));
create table public.invoices(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),bookings_id uuid not null,foreign key (organization_id,bookings_id) references public.bookings(organization_id,id),invoice_no text,unique(organization_id,invoice_no));
create table public.portfolios(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),title text,published boolean default false);
create table public.media_assets(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),portfolios_id uuid not null,foreign key (organization_id,portfolios_id) references public.portfolios(organization_id,id),storage_path text);
create table public.media_consents(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),media_assets_id uuid not null,foreign key (organization_id,media_assets_id) references public.media_assets(organization_id,id),scope text,revoked_at timestamptz);
create table public.saved_looks(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),name text);
create table public.moodboards(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),title text);
create table public.moodboard_items(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),moodboards_id uuid not null,foreign key (organization_id,moodboards_id) references public.moodboards(organization_id,id));
create table public.wedding_plans(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),customers_id uuid not null,foreign key (organization_id,customers_id) references public.customers(organization_id,id));
create table public.wedding_events(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),wedding_plans_id uuid not null,foreign key (organization_id,wedding_plans_id) references public.wedding_plans(organization_id,id),starts timestamptz);
create table public.products(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),name text);
create table public.inventory(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),products_id uuid not null,foreign key (organization_id,products_id) references public.products(organization_id,id),quantity integer check(quantity>=0),expiry date);
create table public.inventory_transactions(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),inventory_id uuid not null,foreign key (organization_id,inventory_id) references public.inventory(organization_id,id),delta integer);
create table public.courses(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),title text);
create table public.course_modules(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),courses_id uuid not null,foreign key (organization_id,courses_id) references public.courses(organization_id,id),title text);
create table public.course_lessons(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),course_modules_id uuid not null,foreign key (organization_id,course_modules_id) references public.course_modules(organization_id,id),title text);
create table public.enrollments(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),courses_id uuid not null,foreign key (organization_id,courses_id) references public.courses(organization_id,id),customers_id uuid not null,foreign key (organization_id,customers_id) references public.customers(organization_id,id),unique(organization_id,courses_id,customers_id));
create table public.lesson_progress(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),enrollments_id uuid not null,foreign key (organization_id,enrollments_id) references public.enrollments(organization_id,id),course_lessons_id uuid not null,foreign key (organization_id,course_lessons_id) references public.course_lessons(organization_id,id),complete boolean);
create table public.quizzes(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),courses_id uuid not null,foreign key (organization_id,courses_id) references public.courses(organization_id,id));
create table public.quiz_attempts(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),quizzes_id uuid not null,foreign key (organization_id,quizzes_id) references public.quizzes(organization_id,id),score int);
create table public.reviews(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),bookings_id uuid not null,foreign key (organization_id,bookings_id) references public.bookings(organization_id,id),verified boolean default false);
create table public.notifications(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),channel text);
create table public.automation_rules(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),enabled boolean default false);
create table public.automation_jobs(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),automation_rules_id uuid not null,foreign key (organization_id,automation_rules_id) references public.automation_rules(organization_id,id),due_at timestamptz);
create table public.message_logs(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),automation_jobs_id uuid not null,foreign key (organization_id,automation_jobs_id) references public.automation_jobs(organization_id,id),status text);
create table public.ai_requests(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),provider text);
create table public.ai_usage(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),ai_requests_id uuid not null,foreign key (organization_id,ai_requests_id) references public.ai_requests(organization_id,id),tokens bigint);
create table public.consent_records(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),scope text,revoked_at timestamptz);
create table public.audit_logs(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),action text);
create table public.business_settings(
 id uuid primary key default gen_random_uuid(),organization_id uuid not null references public.organizations,
 owner_id uuid references auth.users,created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 details jsonb not null default '{}',unique(organization_id,id),unique(organization_id));
do $$
declare t text;
begin
foreach t in array array['profiles','artists','service_categories','services','artist_services','artist_availability','availability_exceptions','packages','package_items','pricing_rules','customers','leads','lead_notes','consultations','quotations','quotation_items','bookings','booking_events','booking_items','slot_reservations','payments','payment_events','refunds','invoices','portfolios','media_assets','media_consents','saved_looks','moodboards','moodboard_items','wedding_plans','wedding_events','products','inventory','inventory_transactions','courses','course_modules','course_lessons','enrollments','lesson_progress','quizzes','quiz_attempts','reviews','notifications','automation_rules','automation_jobs','message_logs','ai_requests','ai_usage','consent_records','audit_logs','business_settings'] loop
 execute format('alter table public.%I enable row level security',t);
 execute format('create trigger touch before update on public.%I for each row execute function public.studio_touch()',t);
 execute format('create policy admin_read on public.%I for select to authenticated using (exists(select from public.organization_members m where m.organization_id=%I.organization_id and m.user_id=auth.uid() and m.role=''admin''))',t,t);
end loop;
end$$;
commit;
