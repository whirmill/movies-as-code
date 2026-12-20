struct Ring;

fn mount_doom(_ring: Ring) {
    // dropped here, forever
}

fn main() {
    let ring = Ring;
    let frodo = ring;   // one owner to rule them all
    // let gollum = ring; // error[E0382]: use of moved value: `ring`
    mount_doom(frodo);
}
