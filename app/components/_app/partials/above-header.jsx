/*
 * Copyright (c) 2023, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: BSD-3-Clause
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/BSD-3-Clause
 */

import React from 'react'
import {Box, HStack, Text} from '@salesforce/retail-react-app/app/components/shared/ui'
import Link from '@salesforce/retail-react-app/app/components/link'

const navItems = [
    {label: 'Home', href: '/'},
    {label: 'Articles', href: '/search'},
    {label: 'About Us', href: '/about'},
    {label: 'The Team', href: '/about'}
]

const AboveHeader = () => {
    return (
        <Box
            bg="black"
            borderBottom="1px solid"
            borderColor="rgba(108, 86, 164, 0.35)"
            px={{base: 4, lg: 8}}
            py={2}
        >
            <HStack
                maxW="container.xxxl"
                mx="auto"
                spacing={{base: 4, md: 6}}
                color="gray.200"
                fontSize={{base: 'sm', md: 'md'}}
                fontWeight="600"
                align="center"
            >
                {navItems.map((item) => (
                    <Link key={item.label} to={item.href} _hover={{textDecoration: 'none'}}>
                        <Text
                            color="gray.200"
                            _hover={{color: 'white'}}
                            transition="color 0.2s ease"
                            letterSpacing="0.05em"
                        >
                            {item.label}
                        </Text>
                    </Link>
                ))}
            </HStack>
        </Box>
    )
}

export default AboveHeader
