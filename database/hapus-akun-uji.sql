-- Menghapus akun uji beban (@example.com) dari database BARU. Database lama di VPS tidak disentuh.
begin;
create temp table uji on commit drop as select id from users where email like '%@example.com' and role = 'pelajar';
delete from quiz_answers where submission_id in (select id from submissions where user_id in (select id from uji));
delete from submissions where user_id in (select id from uji);
delete from messages where sender_id in (select id from uji) or chat_id in (select id from chats where pelajar_id in (select id from uji));
delete from chats where pelajar_id in (select id from uji);
delete from forum_likes where user_id in (select id from uji);
delete from enrollments where user_id in (select id from uji);
delete from material_progress where user_id in (select id from uji);
delete from user_missions where user_id in (select id from uji);
delete from user_badges where user_id in (select id from uji);
delete from xp_history where user_id in (select id from uji);
delete from notifications where user_id in (select id from uji);
delete from user_gamification where user_id in (select id from uji);
delete from users where id in (select id from uji);
commit;
select count(*) from users;
