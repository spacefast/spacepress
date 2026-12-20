<?php
/**
 * Silent fallback entrypoint for SpacePress's minimal theme.
 *
 * App routes and native WordPress pages/posts render through `SpacePress\Wp\AppRouter`
 * using the app's React layouts (`sp/app/layout.tsx`). This file only runs for an unrouted
 * WordPress query on a site without `sp/app/` or when the router declines the request.
 *
 * @package SpacePress
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<main>
<?php
if ( have_posts() ) {
	while ( have_posts() ) {
		the_post();
		echo '<article>';
		the_title( '<h1>', '</h1>' );
		the_content();
		echo '</article>';
	}
}
?>
</main>
<?php wp_footer(); ?>
</body>
</html>
