-- 0001_extensions_enums.sql
-- Extensions and domain enums per dev-contracts.md

create extension if not exists postgis;
create extension if not exists pgcrypto;

do $$ begin
  create type public.user_role as enum ('donor', 'organization', 'admin');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.org_status as enum ('pending', 'approved', 'rejected', 'suspended');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.item_category as enum ('clothing', 'bedding', 'food', 'other');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.item_condition as enum ('worn', 'fair', 'good', 'new');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.need_status as enum ('open', 'closed', 'fulfilled');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.pledge_status as enum ('pledged', 'delivered', 'received', 'rejected', 'cancelled');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.handoff as enum ('dropoff', 'pickup');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.report_target as enum ('need', 'organization', 'message', 'post', 'profile');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.report_reason as enum ('spam', 'fake', 'unsafe', 'abusive', 'other');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.report_status as enum ('open', 'actioned', 'dismissed');
exception when duplicate_object then null; end $$;

