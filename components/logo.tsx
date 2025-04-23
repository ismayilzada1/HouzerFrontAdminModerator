import React from "react";
import { Image, useColorModeValue } from "@chakra-ui/react";

const Logo = () => {
    const logoSrc = useColorModeValue("/logo_houzer_black.png", "/logo_houzer_white.png");

    return (
        <Image
            src={logoSrc}
            alt="Houzer Logo"
            boxSize="40px"
            objectFit="contain"
            float="left"
            mr={2}
        />
    );
};

export default Logo;
