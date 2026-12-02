<?php
// S3 lane only: the disposable store is the `garage` service on the compose network, a private
// address. The uploads backend gets fetch()'s address policy, so this opens that one name, as a site
// plugin would; every other private address stays refused.
add_filter( 'sp_fetch_allow_address', static fn ( $open, $address, $host ) => $open || 'garage' === $host, 10, 3 );
