<?php
/**
 * Front page placeholder — layout ported from Next mock later.
 *
 * @package Lisay_Margarita
 */

get_header();
?>
<main class="lisay-wrap">
	<h1><?php bloginfo( 'name' ); ?></h1>
	<p><?php bloginfo( 'description' ); ?></p>
	<?php if ( function_exists( 'wc_get_page_permalink' ) ) : ?>
		<p>
			<a href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>">
				<?php esc_html_e( 'Каталог (WooCommerce)', 'lisay-margarita' ); ?>
			</a>
		</p>
	<?php endif; ?>
</main>
<?php
get_footer();
