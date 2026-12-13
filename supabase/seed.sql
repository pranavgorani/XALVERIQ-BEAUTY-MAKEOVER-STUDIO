-- Development only
insert into public.organizations(name,domain) values ('XALVERIQ Demo','studio.example') on conflict do nothing;