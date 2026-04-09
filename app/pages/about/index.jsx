import React from 'react'
import {
    Box,
    Container,
    Grid,
    Heading,
    SimpleGrid,
    Text
} from '@salesforce/retail-react-app/app/components/shared/ui'
import Seo from '@salesforce/retail-react-app/app/components/seo'

const values = [
    {
        title: 'Accessibility',
        body: 'Bold ideas deserve a chance to reach the stars. We make space exploration achievable.'
    },
    {
        title: 'Sustainability',
        body: 'Each kit is designed for longevity and tested for resilient missions and experiments.'
    },
    {
        title: 'Imagination',
        body: 'From first launch to final frontier, we build products that fuel creative exploration.'
    },
    {
        title: 'Reliability',
        body: 'Every component is selected to perform with confidence in high-pressure environments.'
    },
    {
        title: 'Collaboration',
        body: 'We partner with makers, teams, and classrooms to build missions together.'
    },
    {
        title: 'Innovation',
        body: 'We keep pushing the boundary between inspiration and practical space tech.'
    }
]

const About = () => {
    return (
        <Box
            bg="#06060c"
            color="gray.100"
            minH="100%"
            py={{base: 6, lg: 10}}
            px={{base: 4, lg: 8}}
            backgroundImage="radial-gradient(circle at 20% -10%, rgba(69, 87, 151, 0.28), transparent 45%), radial-gradient(circle at 90% 0%, rgba(169, 87, 255, 0.18), transparent 35%)"
        >
            <Seo
                title="About Space Lift"
                description="Our journey to make space exploration accessible."
                keywords="space, mission kits, exploration, about us"
            />

            <Container maxW="container.lg" px={0}>
                <Box
                    border="1px solid"
                    borderColor="rgba(140, 141, 185, 0.35)"
                    borderRadius="xl"
                    bg="rgba(10, 10, 16, 0.85)"
                    overflow="hidden"
                >
                    <Box
                        p={{base: 6, lg: 10}}
                        borderBottom="1px solid"
                        borderColor="rgba(140, 141, 185, 0.25)"
                        bg="linear-gradient(120deg, rgba(96, 53, 190, 0.35), rgba(17, 22, 47, 0.92))"
                    >
                        <Heading size="xl" letterSpacing="0.06em" textTransform="uppercase">
                            Our Journey To Make Space Accessible
                        </Heading>
                        <Text color="gray.300" mt={3} maxW="2xl">
                            We build mission-ready kits that bridge curiosity and capability,
                            inspired by the spirit of exploration in your design direction.
                        </Text>
                    </Box>

                    <Grid
                        templateColumns={{base: '1fr', lg: '1.1fr 1fr'}}
                        gap={8}
                        p={{base: 6, lg: 10}}
                    >
                        <Box>
                            <Heading
                                size="md"
                                mb={3}
                                textTransform="uppercase"
                                letterSpacing="0.05em"
                            >
                                Our Story
                            </Heading>
                            <Text color="gray.300">
                                Space Lift started with a simple belief: advanced exploration tools
                                should be usable by anyone with a bold idea. We design mission kits
                                that blend precision engineering with approachable workflows so
                                teams can prototype, test, and launch faster.
                            </Text>
                        </Box>
                        <Box
                            minH="220px"
                            borderRadius="lg"
                            border="1px solid"
                            borderColor="rgba(140, 141, 185, 0.3)"
                            bg="linear-gradient(140deg, rgba(29, 38, 74, 0.95), rgba(8, 8, 12, 0.95))"
                        />
                    </Grid>

                    <Grid
                        templateColumns={{base: '1fr', md: '1fr 1fr'}}
                        gap={6}
                        px={{base: 6, lg: 10}}
                        pb={8}
                    >
                        <Box
                            p={5}
                            borderRadius="lg"
                            bg="rgba(21, 25, 45, 0.7)"
                            border="1px solid"
                            borderColor="rgba(140, 141, 185, 0.3)"
                        >
                            <Heading size="sm" mb={2} textTransform="uppercase">
                                Vision
                            </Heading>
                            <Text color="gray.300">
                                Make the vast potential of space exploration available to everyone.
                            </Text>
                        </Box>
                        <Box
                            p={5}
                            borderRadius="lg"
                            bg="rgba(21, 25, 45, 0.7)"
                            border="1px solid"
                            borderColor="rgba(140, 141, 185, 0.3)"
                        >
                            <Heading size="sm" mb={2} textTransform="uppercase">
                                Mission
                            </Heading>
                            <Text color="gray.300">
                                Design practical, high-quality kits that move ideas from concept to
                                launch.
                            </Text>
                        </Box>
                    </Grid>

                    <Box px={{base: 6, lg: 10}} pb={10}>
                        <Heading size="md" mb={4} textTransform="uppercase" letterSpacing="0.05em">
                            Core Values
                        </Heading>
                        <SimpleGrid columns={{base: 1, md: 2, lg: 3}} spacing={4}>
                            {values.map((value) => (
                                <Box
                                    key={value.title}
                                    p={4}
                                    borderRadius="md"
                                    border="1px solid"
                                    borderColor="rgba(140, 141, 185, 0.3)"
                                    bg="rgba(8, 10, 20, 0.8)"
                                >
                                    <Heading size="xs" mb={2} textTransform="uppercase">
                                        {value.title}
                                    </Heading>
                                    <Text fontSize="sm" color="gray.300">
                                        {value.body}
                                    </Text>
                                </Box>
                            ))}
                        </SimpleGrid>
                    </Box>
                </Box>
            </Container>
        </Box>
    )
}

About.getTemplateName = () => 'about'

export default About
