-- 1. Find out the PG-13 rated comedy movies. DO NOT use the film_list table.eleted scenes.
USE sakila;

SELECT f.film_id, f.title
FROM film f
JOIN film_category fc ON f.film_id = fc.film_id
JOIN category c ON fc.category_id = c.category_id
WHERE f.rating = 'PG-13'
  AND c.name = 'Comedy';

-- 2. Find out the top 3 rented horror movies.  
USE sakila;

SELECT f.film_id, f.title, COUNT(r.rental_id) AS total_rentals
FROM rental r
JOIN inventory i ON r.inventory_id = i.inventory_id
JOIN film f ON i.film_id = f.film_id
JOIN film_category fc ON f.film_id = fc.film_id
JOIN category c ON fc.category_id = c.category_id
WHERE c.name = 'Horror'
GROUP BY f.film_id
ORDER BY total_rentals DESC
LIMIT 3;

-- 3. Find out the list of customers from India who have rented sports movies.
USE sakila;

SELECT DISTINCT c.customer_id, c.first_name, c.last_name, co.country
FROM customer c
JOIN address a ON c.address_id = a.address_id
JOIN city ci ON a.city_id = ci.city_id
JOIN country co ON ci.country_id = co.country_id
JOIN rental r ON c.customer_id = r.customer_id
JOIN inventory i ON r.inventory_id = i.inventory_id
JOIN film f ON i.film_id = f.film_id
JOIN film_category fc ON f.film_id = fc.film_id
JOIN category cat ON fc.category_id = cat.category_id
WHERE co.country = 'India'
  AND cat.name = 'Sports';

-- 4. Find out the list of customers from Canada who have rented “NICK WAHLBERG” movies.
USE sakila;

SELECT DISTINCT c.customer_id, c.first_name, c.last_name, co.country
FROM customer c
JOIN address a ON c.address_id = a.address_id
JOIN city ci ON a.city_id = ci.city_id
JOIN country co ON ci.country_id = co.country_id
JOIN rental r ON c.customer_id = r.customer_id
JOIN inventory i ON r.inventory_id = i.inventory_id
JOIN film f ON i.film_id = f.film_id
JOIN film_actor fa ON f.film_id = fa.film_id
JOIN actor act ON fa.actor_id = act.actor_id
WHERE co.country = 'Canada'
  AND act.first_name = 'NICK'
  AND act.last_name = 'WAHLBERG';
 

-- 5. Find out the number of movies in which “SEAN WILLIAMS” acted.

USE sakila;

SELECT COUNT(DISTINCT f.film_id) AS total_movies
FROM film f
JOIN film_actor fa ON f.film_id = fa.film_id
JOIN actor a ON fa.actor_id = a.actor_id
WHERE a.first_name = 'SEAN'
  AND a.last_name = 'WILLIAMS';