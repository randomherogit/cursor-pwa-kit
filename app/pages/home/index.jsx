/*
 * Copyright (c) 2022, Salesforce, Inc.
 * All rights reserved.
 * SPDX-License-Identifier: BSD-3-Clause
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/BSD-3-Clause
 */

import React, {useEffect} from 'react'
import {useLocation} from 'react-router-dom'
import {useProductSearch} from '@salesforce/commerce-sdk-react'
import {useServerContext} from '@salesforce/pwa-kit-react-sdk/ssr/universal/hooks'
import {
    Box,
    Button,
    Container,
    Heading,
    SimpleGrid,
    Stack,
    Text
} from '@salesforce/retail-react-app/app/components/shared/ui'
import Link from '@salesforce/retail-react-app/app/components/link'
import Seo from '@salesforce/retail-react-app/app/components/seo'
import ProductScroller from '@salesforce/retail-react-app/app/components/product-scroller'
import Island from '@salesforce/retail-react-app/app/components/island'
import useEinstein from '@salesforce/retail-react-app/app/hooks/use-einstein'
import useDataCloud from '@salesforce/retail-react-app/app/hooks/use-datacloud'
import {
    HOME_SHOP_PRODUCTS_CATEGORY_ID,
    HOME_SHOP_PRODUCTS_LIMIT,
    MAX_CACHE_AGE,
    STALE_WHILE_REVALIDATE
} from '@salesforce/retail-react-app/app/constants'

const Home = () => {
    const einstein = useEinstein()
    const dataCloud = useDataCloud()
    const {pathname} = useLocation()

    const {res} = useServerContext()
    if (res) {
        res.set(
            'Cache-Control',
            `s-maxage=${MAX_CACHE_AGE}, stale-while-revalidate=${STALE_WHILE_REVALIDATE}`
        )
    }

    const {data: productSearchResult, isLoading} = useProductSearch({
        parameters: {
            allImages: true,
            allVariationProperties: true,
            expand: ['promotions', 'variations', 'prices', 'images', 'custom_properties'],
            limit: HOME_SHOP_PRODUCTS_LIMIT,
            perPricebook: true,
            refine: [`cgid=${HOME_SHOP_PRODUCTS_CATEGORY_ID}`, 'htype=master']
        }
    })

    /**************** Einstein ****************/
    useEffect(() => {
        einstein.sendViewPage(pathname)
        dataCloud.sendViewPage(pathname)
    }, [])

    const categoryCards = [
        {
            title: 'Keep The Mission Running',
            text: 'From satellite launches to robotics and digital simulations, build with confidence.',
            link: '/search'
        },
        {
            title: 'See Space Like Never Before',
            text: 'Capture views and telemetry with imaging kits and mission-ready accessories.',
            link: '/search'
        },
        {
            title: 'Where Ideas Meet The Frontier',
            text: 'Prototype, test, and launch with reliable hardware for your next experiment.',
            link: '/search'
        },
        {
            title: 'Elevate Your Mission',
            text: 'From navigation to data logging, discover the essentials for every phase.',
            link: '/search'
        }
    ]

    return (
        <Box
            data-testid="home-page"
            layerStyle="page"
            width="100%"
            maxW="none"
            mx={0}
            bg="#05050b"
            color="gray.100"
            px={{base: 4, lg: 8}}
            pb={{base: 8, lg: 16}}
            backgroundImage="radial-gradient(circle at 15% -10%, rgba(59, 79, 146, 0.32), transparent 42%), radial-gradient(circle at 90% 10%, rgba(162, 89, 255, 0.2), transparent 30%)"
        >
            <Seo
                title="Space Lift | Final Frontier Store"
                description="Space-themed storefront for mission kits and exploration products."
                keywords="space kits, mission hardware, rover, payload, final frontier"
            />

            <Container maxW="container.xl" px={0} pt={{base: 6, lg: 10}}>
                <Box
                    border="1px solid"
                    borderColor="rgba(120, 124, 169, 0.35)"
                    borderRadius="xl"
                    bg="rgba(7, 8, 16, 0.88)"
                    overflow="hidden"
                    mb={8}
                >
                    <Box
                        px={{base: 6, lg: 10}}
                        py={{base: 10, lg: 16}}
                        bg="linear-gradient(135deg, rgba(21, 37, 74, 0.8), rgba(10, 10, 15, 0.96))"
                    >
                        <Text
                            color="orange.200"
                            fontSize="xs"
                            letterSpacing="0.16em"
                            textTransform="uppercase"
                            mb={3}
                        >
                            Space Lift
                        </Text>
                        <Heading
                            as="h1"
                            size="2xl"
                            textTransform="uppercase"
                            letterSpacing="0.05em"
                            maxW="2xl"
                        >
                            Your Gateway To The Final Frontier
                        </Heading>
                        <Text mt={4} color="gray.300" maxW="2xl">
                            Imagine. Build. Launch. Curated kits and mission gear to move your ideas
                            from concept to orbit.
                        </Text>
                        <Stack direction={{base: 'column', sm: 'row'}} mt={7}>
                            <Button
                                as={Link}
                                to="/search"
                                bg="orange.400"
                                color="black"
                                _hover={{bg: 'orange.300'}}
                            >
                                Explore Our Kits
                            </Button>
                            <Button
                                as={Link}
                                to="/about"
                                variant="outline"
                                borderColor="purple.300"
                                color="purple.100"
                                _hover={{bg: 'whiteAlpha.100'}}
                            >
                                Learn About Us
                            </Button>
                        </Stack>
                    </Box>
                </Box>

                <Stack spacing={8}>
                    <Box>
                        <Heading size="lg" textTransform="uppercase" letterSpacing="0.05em" mb={2}>
                            Why Innovators Choose Us
                        </Heading>
                        <Text color="gray.100" maxW="3xl" fontSize="md">
                            We combine precision-tested components and modular mission packs so
                            teams can iterate quickly and confidently.
                        </Text>
                    </Box>

                    <SimpleGrid columns={{base: 1, md: 2}} spacing={4}>
                        {categoryCards.map((card) => (
                            <Box
                                key={card.title}
                                border="1px solid"
                                borderColor="rgba(127, 135, 191, 0.35)"
                                borderRadius="lg"
                                p={5}
                                bg="rgba(13, 16, 31, 0.86)"
                            >
                                <Heading size="sm" textTransform="uppercase" mb={2}>
                                    {card.title}
                                </Heading>
                                <Text color="gray.100" fontSize="sm" mb={4}>
                                    {card.text}
                                </Text>
                                <Link to={card.link} color="orange.300" fontWeight="700">
                                    Browse products
                                </Link>
                            </Box>
                        ))}
                    </SimpleGrid>
                </Stack>

                {productSearchResult && (
                    <Box mt={12}>
                        <Heading size="lg" textTransform="uppercase" letterSpacing="0.05em" mb={2}>
                            Featured Mission Kits
                        </Heading>
                        <Text color="gray.300" mb={6}>
                            Catalog-powered products from your existing Commerce Cloud setup.
                        </Text>
                        <Island hydrateOn={'visible'}>
                            <ProductScroller
                                products={productSearchResult?.hits}
                                isLoading={isLoading}
                            />
                        </Island>
                    </Box>
                )}
            </Container>
        </Box>
    )
}

Home.getTemplateName = () => 'home'

export default Home
