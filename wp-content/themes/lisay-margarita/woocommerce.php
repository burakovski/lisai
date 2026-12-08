<?php
/**
 * WooCommerce wrapper.
 *
 * @package Lisay_Margarita
 */

get_header();
?>
<main class="mx-auto max-w-[1680px] px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14">
	<?php woocommerce_content(); ?>
</main>
<?php
get_footer();
