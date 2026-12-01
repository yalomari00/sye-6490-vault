-- Decks can also come from text files (TXT, MD, DOCX). The browser turns them into plain text and uploads a .txt file.
alter table public.decks
  add column source_type text not null default 'pdf' check (source_type in ('pdf', 'text'));

update storage.buckets
set allowed_mime_types = array['application/pdf', 'text/plain']
where id = 'pdfs';
