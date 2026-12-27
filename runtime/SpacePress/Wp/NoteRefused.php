<?php

declare(strict_types=1);

namespace SpacePress\Wp;

/** A document can't hold the note that a build published its edits ({@see EditableTsx::install()}). */
final class NoteRefused extends \RuntimeException {

}
