import { Icon } from "@chakra-ui/react";
import {
    Input,
    InputGroup,
    InputGroupProps,
    InputLeftElement,
} from "@chakra-ui/react";
import { Flex } from "@chakra-ui/react";
import React from "react";
import { FiSearch } from "react-icons/fi";
import useSearchStore from "../../../lib/searchStore"; // adjust the path if needed

const Search = (props: InputGroupProps) => {
    const { searchTerm, setSearchTerm } = useSearchStore();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };

    return (
        <Flex {...props}>
            <InputGroup display="flex" alignItems="center">
                <InputLeftElement
                    h="full"
                    pointerEvents="none"
                    children={<Icon as={FiSearch} color="blue.600" fontSize="lg" />}
                />
                <Input
                    type="text"
                    placeholder="Search for people, document, goods..."
                    fontSize="sm"
                    _placeholder={{
                        textStyle: "light",
                    }}
                    variant="unstyled"
                    value={searchTerm}
                    onChange={handleChange}
                />
            </InputGroup>
        </Flex>
    );
};

export default Search;
