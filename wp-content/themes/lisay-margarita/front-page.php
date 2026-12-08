<?php
/**
 * Front page — sections parity with Next home.
 *
 * @package Lisay_Margarita
 */

get_header();
?>
<div class="flex-1">
	<?php
	get_template_part( 'template-parts/home/hero' );
	get_template_part( 'template-parts/home/about' );
	get_template_part( 'template-parts/home/oracle' );
	get_template_part( 'template-parts/home/how' );
	get_template_part( 'template-parts/home/future' );
	get_template_part( 'template-parts/home/faq' );
	?>
</div>
<?php
get_footer();