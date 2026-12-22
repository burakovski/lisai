<?php
/**
 * Shipping zones + Lisay Belpost World (idempotent).
 *
 * @package Lisay_Margarita
 */

if ( ! defined( 'ABSPATH' ) ) {
	echo "Run inside WordPress (wp eval-file).\n";
	exit( 1 );
}

if ( ! class_exists( 'WooCommerce' ) ) {
	echo "WooCommerce is not active.\n";
	exit( 1 );
}

/**
 * @return WC_Shipping_Zone|null
 */
function lisay_find_shipping_zone_by_name( string $name ): ?WC_Shipping_Zone {
	foreach ( WC_Shipping_Zones::get_zones() as $row ) {
		if ( isset( $row['zone_name'] ) && $row['zone_name'] === $name ) {
			return WC_Shipping_Zones::get_zone( (int) $row['zone_id'] );
		}
	}
	return null;
}

function lisay_zone_has_belpost( WC_Shipping_Zone $zone ): bool {
	foreach ( $zone->get_shipping_methods( false ) as $method ) {
		if ( isset( $method->id ) && $method->id === 'lisay_belpost_world' ) {
			return true;
		}
	}
	return false;
}

function lisay_configure_belpost_instance( WC_Shipping_Zone $zone, string $rate_table, string $title ): void {
	foreach ( $zone->get_shipping_methods( false ) as $method ) {
		if ( ! isset( $method->id ) || $method->id !== 'lisay_belpost_world' ) {
			continue;
		}
		if ( ! method_exists( $method, 'get_instance_option_key' ) ) {
			continue;
		}
		$key      = $method->get_instance_option_key();
		$settings = get_option( $key, array() );
		if ( ! is_array( $settings ) ) {
			$settings = array();
		}
		$settings['title']             = $title;
		$settings['rate_table']        = $rate_table;
		$settings['packaging_weight']  = $settings['packaging_weight'] ?? '50';
		$settings['extra_step_weight'] = $settings['extra_step_weight'] ?? '500';
		$settings['extra_step_price']  = $settings['extra_step_price'] ?? '8';
		$settings['free_shipping_min'] = $settings['free_shipping_min'] ?? '0';
		update_option( $key, $settings, false );
	}
}

function lisay_ensure_belpost_in_zone(
	WC_Shipping_Zone $zone,
	string $rate_table,
	string $title = 'Доставка Белпочтой (с трек-номером)'
): void {
	if ( ! lisay_zone_has_belpost( $zone ) ) {
		$zone->add_shipping_method( 'lisay_belpost_world' );
	}
	lisay_configure_belpost_instance( $zone, $rate_table, $title );
}

$rates_by = "100:12.00\n250:18.50\n500:24.00\n1000:32.00";
$rates_world = "100:18.00\n500:32.00\n1000:48.00\n2000:62.00";

$belarus = lisay_find_shipping_zone_by_name( 'Беларусь' );
if ( ! $belarus instanceof WC_Shipping_Zone ) {
	$belarus = new WC_Shipping_Zone();
	$belarus->set_zone_name( 'Беларусь' );
	$belarus->set_zone_order( 1 );
	$belarus->save();
	$belarus->add_location( 'BY', 'country' );
}
lisay_ensure_belpost_in_zone( $belarus, $rates_by );

$world = new WC_Shipping_Zone( 0 );
lisay_ensure_belpost_in_zone( $world, $rates_world, 'Международная доставка Белпочтой' );

echo "Shipping zones: Беларусь + «остальной мир» с Lisay Belpost World.\n";