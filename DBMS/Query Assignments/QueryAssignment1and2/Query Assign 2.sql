-- 1. Find out the number of documentaries with deleted scenes

USE sakila;

SELECT COUNT(*) AS documentaries_with_deleted_scenes
FROM film f
JOIN film_category fc ON f.film_id = fc.film_id
JOIN category c ON fc.category_id = c.category_id
WHERE c.name = 'Documentary'
  AND f.special_features LIKE '%Deleted Scenes%';

-- 2. Find out the number of sci-fi movies rented by the store managed by Jon Stephens
USE sakila;

SELECT COUNT(*) AS rented_sci_fi_movies
FROM staff s
JOIN store st ON s.store_id = st.store_id
JOIN customer c ON c.store_id = st.store_id
JOIN rental r ON c.customer_id = r.customer_id
JOIN inventory i ON r.inventory_id = i.inventory_id
JOIN film f ON i.film_id = f.film_id
JOIN film_category fc ON f.film_id = fc.film_id
JOIN category cat ON fc.category_id = cat.category_id
WHERE s.first_name = 'Jon'
  AND s.last_name = 'Stephens'
  AND cat.name = 'Sci-Fi';
  
-- 3. Find out the total sales from Animation movies

USE sakila;

SELECT ROUND(SUM(p.amount), 2) AS total_sales_from_animation
FROM payment p
JOIN rental r ON p.rental_id = r.rental_id
JOIN inventory i ON r.inventory_id = i.inventory_id
JOIN film f ON i.film_id = f.film_id
JOIN film_category fc ON f.film_id = fc.film_id
JOIN category c ON fc.category_id = c.category_id
WHERE c.name = 'Animation';

-- 4. Find out the top 3 rented category of movies by “PATRICIA JOHNSON”
USE sakila;

SELECT c.name AS category_name, COUNT(r.rental_id) AS rental_count
FROM customer cust
JOIN rental r ON cust.customer_id = r.customer_id
JOIN inventory i ON r.inventory_id = i.inventory_id
JOIN film f ON i.film_id = f.film_id
JOIN film_category fc ON f.film_id = fc.film_id
JOIN category c ON fc.category_id = c.category_id
WHERE cust.first_name = 'PATRICIA'
  AND cust.last_name = 'JOHNSON'
GROUP BY c.name
ORDER BY rental_count DESC
LIMIT 3;

-- 5. Find out the number of R rated movies rented by “SUSAN WILSON”

USE sakila;

SELECT COUNT(*) AS r_rated_rented_movies
FROM customer c
JOIN rental r ON c.customer_id = r.customer_id
JOIN inventory i ON r.inventory_id = i.inventory_id
JOIN film f ON i.film_id = f.film_id
WHERE c.first_name = 'SUSAN'
  AND c.last_name = 'WILSON'
  AND f.rating = 'R';
